// https://www.npmjs.com/package/jsonwebtoken

import JWT from 'jsonwebtoken'

/** Function tạo mới 1 token - cần 3 tham số đầu vào
 * userInfo: Những thông tin muốn đính kèm vào token
 * secretSignature: Chữ ký bí mật (dạng một chuỗi string ngẫu nhiên)
 * tokenLife: thời gian sống của token
*/
const generateToken = async (userInfo, secretSignature, tokenLife) => {
  try {
    // Hàm sign của thư viện jwt- thuật toán mặc định là HS256
    return JWT.sign(userInfo, secretSignature, { algorithm: 'HS256', expiresIn: tokenLife })
  } catch (error) {
    throw new Error(error)
  }
}
/**Function kiểm tra xem token có hợp lệ ko (token tạo ra có đúng với chữ kí bí mật trong dự án không) */
const verifyToken = async (token, secretSignature) => {
  try {
    return JWT.verify(token, secretSignature)
  } catch (error) {
    throw new Error(error)
  }
}

export const JwtProvider = {
  generateToken,
  verifyToken
}