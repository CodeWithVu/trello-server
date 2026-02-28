import { slugify } from '~/utils/formaters'
import { boardModel } from '~/models/boardModel'

const createNew = async ( reqBody ) => {
  // eslint-disable-next-line no-useless-catch
  try {
    // Xử lý logic dữ liệu
    const newBoard = {
      ...reqBody,
      slug: slugify(reqBody.title)
    }
    //Gọi tới tầng model để xử lý lưu bản ghi vào database
    const createdBoard = await boardModel.createNew(newBoard)
    // console.log(createdBoard)

    // Lấy bản ghi board sau khi gọi
    const getNewBoard = await boardModel.findOneById(createdBoard.insertedId)
    // console.log(getNewBoard)

    return getNewBoard
  } catch (error) {
    throw error
  }
}

export const boardService = {
  createNew
}