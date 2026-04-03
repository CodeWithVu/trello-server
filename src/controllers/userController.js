import { StatusCodes } from 'http-status-codes'
import { userService } from '~/services/userService'
import ms from 'ms'
import { env } from '~/config/environment'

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


export const userController = {
  createNew,
  verifyAccount,
  login
}