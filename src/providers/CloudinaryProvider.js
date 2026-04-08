import cloudinary from 'cloudinary'
import streamifier from 'streamifier'
import { env } from '~/config/environment'

// Cáu hình cloudinary, cấu hình v2
const cloudinaryV2 = cloudinary.v2
cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET
})

// Khởi tạo một cái function để thực hiện upload file lên cloudinary
const streamUpload = (fileBuffer, folderName = 'users') => {
  return new Promise((resolve, reject) => {
    const stream = cloudinaryV2.uploader.upload_stream({ folder: folderName }, (err, result) => {
      if (err) reject(err)
      else resolve(result)
    })
    // thực hiện upload cái lưồng trên bằng lib streamifier
    streamifier.createReadStream(fileBuffer).pipe(stream)
  }
  )
}

export const cloudinaryProvider = {
  streamUpload
}

