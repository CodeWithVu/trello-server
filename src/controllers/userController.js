import { StatusCodes } from 'http-status-codes'
import { userService } from '~/services/userService'
import ms from 'ms'
import { env } from '~/config/environment'
import ApiError from '~/utils/ApiErrors'

const createNew = async (req, res, next) => {
  try {
    const createdUser = await userService.createNew(req.body)
    res.status(StatusCodes.CREATED).json(createdUser)
  } catch (error) {
    next(error)
  }
}

const verifyAccount = async (req, res, next) => {
  try {
    const result = await userService.verifyAccount(req.body)
    res.status(StatusCodes.OK).json(result)
  } catch (error) {
    next(error)
  }
}

const login = async (req, res, next) => {
  try {
    const result = await userService.login(req.body)

    const isProduction = env.BUILD_MODE === 'production'
    const cookieBaseOptions = {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      path: '/'
    }

    res.cookie('accessToken', result.accessToken, {
      ...cookieBaseOptions,
      // Access token cookie nên hết hạn cùng tuổi thọ JWT access token
      maxAge: ms(env.ACCESS_TOKEN_LIFE || '1h')
    })

    res.cookie('refreshToken', result.refreshToken, {
      ...cookieBaseOptions,
      maxAge: ms(env.REFRESH_TOKEN_LIFE || '14 days')
    })

    res.status(StatusCodes.OK).json(result)

  } catch (error) {
    next(error)
  }
}

const logout = async (req, res, next) => {
  try {
    res.clearCookie('accessToken')
    res.clearCookie('refreshToken')

    res.status(StatusCodes.OK).json({ loggedOut: true })
  } catch (error) {
    next(error)
  }
}

const refreshToken = async (req, res, next) => {
  try {
    const result = await userService.refreshToken(req.cookies?.refreshToken)
    const isProduction = env.BUILD_MODE === 'production'
    res.cookie('accessToken', result.accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      path: '/',
      maxAge: ms(env.ACCESS_TOKEN_LIFE || '1h')
    })
    res.status(StatusCodes.OK).json(result)
  } catch (error) {
    next(new ApiError(StatusCodes.FORBIDDEN, 'Please Sign in: (Error from refresh Token)'))
  }
}

const update = async (req, res, next) => {
  try {
    const userId = req.jwtDecoded._id
    const userAvatarFile = req.file
    // console.log('Controller > userAvatarFile', userAvatarFile)
    const updatedUser = await userService.update(userId, req.body, userAvatarFile)
    res.status(StatusCodes.OK).json(updatedUser)
  } catch (error) {
    next(error)
  }
}


export const userController = {
  createNew,
  verifyAccount,
  login,
  logout,
  refreshToken,
  update
}