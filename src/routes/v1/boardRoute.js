import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { boardValidation } from '~/validations/boardValidation'
import { boardController } from '~/controllers/boardController'
import { authMiddleware } from '~/middlewares/authMiddleware'

const Router = express.Router()

Router.route('/')
  .get((req, res) => {
    res.status(StatusCodes.OK).json({ message: 'Note: API get list boards ' })
  })
  .post(authMiddleware.isAuthorized, boardValidation.createNew, boardController.createNew)

// Route để lấy chi tiết, cập nhật hoặc xóa một cái Board cụ thể, bắt buộc phải truyền param :id
Router.route('/:id')
  .get(authMiddleware.isAuthorized, boardController.getDetails)
  .put(authMiddleware.isAuthorized, boardValidation.update, boardController.update) // update


// API hỗ trợ việc di chuyển card giữa các column khác nhau trong một board
Router.route('/supports/moving_cards')
  .put(authMiddleware.isAuthorized, boardValidation.moveCardToDiffentColumns, boardController.moveCardToDiffentColumns)

export const boardRoute = Router