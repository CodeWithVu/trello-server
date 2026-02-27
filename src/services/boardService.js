import { slugify } from '~/utils/formaters'


const createNew = async ( reqBody ) => {
  // eslint-disable-next-line no-useless-catch
  try {
    // Xử lý logic dữ liệu
    const newBoard = {
      ...reqBody,
      slug: slugify(reqBody.title)
    }

    //Gọi tới tầng model để xử lý lưu bản ghi vào database

    return newBoard
  } catch (error) {
    throw error
  }
}

export const boardService = {
  createNew
}