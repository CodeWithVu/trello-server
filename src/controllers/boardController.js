import { StatusCodes } from 'http-status-codes'
import ApiError from '~/utils/ApiErrors'

const createNew = async (req, res, next) => {
  try {
    res.status(StatusCodes.CREATED).json({ message: 'Post from controller: API get list boards ' })
  } catch (error) {
    next(error)
  }
}

export const boardController = {
  createNew
}