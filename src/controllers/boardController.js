import { StatusCodes } from 'http-status-codes'

const createNew = async (req, res) => {
  try {
    res.status(StatusCodes.CREATED).json({ message: 'Post from controller: API get list boards ' })
    console.log('req.body', req.body)
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      errors: error.message
    })
  }
}

export const boardController = {
  createNew
}