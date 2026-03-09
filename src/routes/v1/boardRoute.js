import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { boardValidation } from '~/validations/boardValidation'
import { boardController } from '~/controllers/boardController'

const Router = express.Router()

Router.route('/')
  .get((req, res) => {
    res.status(StatusCodes.OK).json({ message: 'Note: API get list boards ' })
  })
  .post(boardValidation.createNew, boardController.createNew)

// Route để lấy chi tiết, cập nhật hoặc xóa một cái Board cụ thể, bắt buộc phải truyền param :id
Router.route('/:id')
  .get(boardController.getDetails)
  .put() // update


export const boardRoute = Router