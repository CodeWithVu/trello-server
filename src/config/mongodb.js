/**
 * Updated by trungquandev.com's author on August 17 2023
 * YouTube: https://youtube.com/@trungquandev
 * "A bit of fragrance clings to the hand that gives flowers!"
 */

const MONGODB_URI = 'mongodb+srv://vunguyenanhdn:EM78z0hEYMIbQ150@cluster0-vunguyen.irbtfaz.mongodb.net/?appName=Cluster0-VuNguyen'

const DATABASE_NAME = 'trello_mernstack'

import { MongoClient, ServerApiVersion } from 'mongodb'

let trelloDatabaseInstance = null

const mongoClientInstance = new MongoClient(MONGODB_URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true
  }
})

export const CONNECT_DB = async () => {
  // Gọi kết nối mongoDB Atlas vơi URI đã khai báo trong thân của mongoClientInstance
  await mongoClientInstance.connect()

  trelloDatabaseInstance = mongoClientInstance.db(DATABASE_NAME)
}

export const GET_DB = () => {
  if (!trelloDatabaseInstance) throw new Error('Must connect to database first')
  return trelloDatabaseInstance
}

export const CLOSE_DB = async () => {
  // đóng kết nối mongoDB Atlas vơi URI đã khai báo trong thân của mongoClientInstance
  await mongoClientInstance.close()
}
