import { StatusCodes } from 'http-status-codes'
import { userModel } from '~/models/userModel'
import ApiError from '~/utils/ApiErrors'
import bcriptjs from 'bcryptjs'
import { v4 as uuidV4 } from 'uuid'
import { pickUser } from '~/utils/formaters'
import { WEBSITE_DOMAIN } from '~/utils/constants'
import { BrevoProvider } from '~/providers/BrevoProvider'
import { env } from '~/config/environment'
import { JwtProvider } from '~/providers/JwtProvider'

const createNew = async (reqBody) => {
  // kiểm tra xem email đã tồn tại trong hệ thống hay chưa
  const existUser = await userModel.findOneByEmail(reqBody.email)
  if (existUser) {
    throw new ApiError(StatusCodes.CONFLICT, 'Email already exists!')
  }

  // tạo data để lưu vào database
  const nameFromEmail = reqBody.email.split('@')[0]
  const newUser = {
    email: reqBody.email,
    password: bcriptjs.hashSync(reqBody.password, 8), // tham số thứ 2 là độ phức tạp, số càng cao băm càng lâu
    username: nameFromEmail,
    displayName: nameFromEmail, // mặc định đăng ký thì tạo sẵn cho người dùng
    verifyToken: uuidV4()
  }

  // Thực hiện lưu thông tin user vào database
  const createdUser = await userModel.createNew(newUser)
  const getNewUser = await userModel.findOneById(createdUser.insertedId)

  // gửi email cho người dùng xác thực tài khoản
  const verificationLink = `${WEBSITE_DOMAIN}/account/verification?email=${getNewUser.email}&token=${
    getNewUser.verifyToken}`
  const customSubject = 'Please verify email before using our service'
  const httlContent = `
      <h3>Here is your verification link: </h3>
      <h3>${verificationLink}</h3>
      <h3>Sincerely,<br/> VuNguyenDev </h3>
    `
  // Gọi tới cái provider gửi email
  await BrevoProvider.sendEmail(getNewUser.email, customSubject, httlContent)

  // return trả về dữ liệu cho phía Controller
  return pickUser(getNewUser)
}

const verifyAccount = async (reqBody) => {
  const existUser = await userModel.findOneByEmail(reqBody.email)

  if (!existUser) throw new ApiError(StatusCodes.NOT_FOUND, 'Account not found!')

  if (existUser.isActive) throw new ApiError(StatusCodes.NOT_ACCEPTABLE, 'Your account is already active!')

  if (reqBody.token !== existUser.verifyToken) throw new ApiError(StatusCodes.NOT_ACCEPTABLE, 'Token is invalid !')

  // Nếu mọi thứ ok thì bắt đầu update lại thông tin user'
  const updateData = {
    isActive: true,
    verifyToken: null
  }
  const updatedUser = await userModel.update(existUser._id, updateData)

  return pickUser(updatedUser)
}

const login = async (reqBody) => {
  //
  const existUser = await userModel.findOneByEmail(reqBody.email)
  if (!existUser) throw new ApiError(StatusCodes.NOT_FOUND, 'Account not found!')
  if (!existUser.isActive) throw new ApiError(StatusCodes.NOT_ACCEPTABLE, 'Your account is not active!')
  if (!bcriptjs.compareSync(reqBody.password, existUser.password)) {
    throw new ApiError(StatusCodes.NOT_ACCEPTABLE, 'Your email or password is incorrect!')
  }
  /** Nếu mọi thứ ok thì bắt đầu tạo token trả về cho phía fe*/
  // Thông tin sẽ đính kèm trong JWT Token bao gồm _id và email của user
  const userInfo = {
    _id: existUser._id,
    email: existUser.email
  }

  // Tạo ra 2 loại token, accessToken và refresh token để trả về cho phía FE
  const accessToken = await JwtProvider.generateToken(
    userInfo,
    env.ACCESS_TOKEN_SECRET_SIGNATURE,
    env.ACCESS_TOKEN_LIFE
  )

  const refreshToken = await JwtProvider.generateToken(
    userInfo,
    env.REFRESH_TOKEN_SECRET_SIGNATURE,
    env.ACCESS_TOKEN_LIFE
  )

  // Trả về thông tin user kèm theo 2 token vừa tạo
  return { accessToken, refreshToken, ...pickUser(existUser) }
}

const refreshToken = async (clientRefreshToken) => {
  try {
    // Verify / giải mã cái refresh token xem có hợp lệ không
    const refreshTokenDecoded = await JwtProvider.verifyToken(
      clientRefreshToken,
      env.REFRESH_TOKEN_SECRET_SIGNATURE )

    const userInfo = {
      _id: refreshTokenDecoded._id,
      email: refreshTokenDecoded.email
    }

    // Tạo access token mới
    const accessToken = await JwtProvider.generateToken(
      userInfo,
      env.ACCESS_TOKEN_SECRET_SIGNATURE,
      5
      // env.ACCESS_TOKEN_LIFE
    )

    return { accessToken }

  } catch (error) {
    throw new Error(error) }
}

export const userService = {
  createNew,
  verifyAccount,
  login,
  refreshToken
}