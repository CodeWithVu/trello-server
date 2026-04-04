import { StatusCodes } from 'http-status-codes'
import { JwtProvider } from '~/providers/JwtProvider'
import { env } from '~/config/environment'
import ApiError from '~/utils/ApiErrors'

// Xác nhận coi JWT accessToken nhận được từ phía FE có hợp lệ không
const isAuthorized = async (req, res, next) => {
  // lấy accessToken nằm trong request cookie phía client - withCredential trong file authorizeAxios
  const clientAccessToken = req.cookies?.accessToken

  // Nếu như cái clientAccessToken không tồn tại thì trả về lỗi
  if (!clientAccessToken) {
    // NẾU NHƯ không có accessToken (do bị trình duyệt tự xoá vì hết hạn maxAge)
    // NHƯNG CÒN refreshToken -> Trả về 410 (GONE) để frontend biết gọi /refreshToken
    if (req.cookies?.refreshToken) {
      return next(new ApiError(StatusCodes.GONE, 'Need to refresh token'))
    }

    return next(new ApiError(StatusCodes.UNAUTHORIZED, 'Unauthorized! (token not found)'))
  }

  try {
    // B1: Giải mã xem token có hợp lệ không
    const accessTokenDecoded = await JwtProvider.verifyToken(clientAccessToken, env.ACCESS_TOKEN_SECRET_SIGNATURE)
    // console.log(accessTokenDecoded)

    // B2: Nếu token hợp lệ, lưu thông tin giải mã được vào req.jwtDecoded, để sử dụng cho các tầng sử lý phía sau
    req.jwtDecoded = accessTokenDecoded


    // B3: Cho phép cái request đi tiếp
    next()

  } catch (error) {
    // Nếu accessToken bị hết hạn thì cần trả về một mã lỗi cho phía FE biết để gọi api refreshToken
    // console.log('Middleware Error', error)
    if (error?.message?.includes('jwt expired')) {
      next(new ApiError(StatusCodes.GONE, 'Need to refresh token'))
      return
    }

    // Nếu cái accessToken không hợp lệ hoặc do bất kỳ điều gì khác ngoài hết hạn thì trả lỗi 401 cho fe gọi api sign out
    next(new ApiError(StatusCodes.UNAUTHORIZED, 'Unauthorized! (token not found)'))

  }
}

export const authMiddleware = { isAuthorized }