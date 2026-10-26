import { WHITELIST_DOMAINS } from '~/utils/constants'
import { env } from '~/config/environment'
import { StatusCodes } from 'http-status-codes'
import ApiError from '~/utils/ApiErrors'

export const corsOptions = {
  origin: function (origin, callback) {
    // Nếu môi trường là dev thì cho qua luôn
    if (env.BUILD_MODE === 'dev') {
      return callback(null, true)
    }

    // Cho phép các request không có Origin (same-origin hoặc non-browser)
    if (!origin) {
      return callback(null, true)
    }

    //env.BUILD_MODE = production

    // Kiểm tra xem origin có phải là domain được chấp nhận hay không (bao gồm các subdomain onrender.com)
    if (WHITELIST_DOMAINS.includes(origin) || origin.endsWith('.onrender.com')) {
      return callback(null, true)
    }

    // Cuối cùng nếu domain không được chấp nhận thì trả về lỗi
    return callback(new ApiError(StatusCodes.FORBIDDEN, `${origin} not allowed by our CORS Policy.`))
  },

  // Some legacy browsers (IE11, various SmartTVs) choke on 204
  optionsSuccessStatus: 200,

  // CORS sẽ cho phép nhận cookies từ request, (Nhá hàng :D | Ở khóa MERN Stack Advance nâng cao học trực tiếp mình sẽ hướng dẫn các bạn đính kèm jwt access token và refresh token vào httpOnly Cookies)
  credentials: true
}