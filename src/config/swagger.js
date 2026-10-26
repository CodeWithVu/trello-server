import swaggerUi from 'swagger-ui-express'
import YAML from 'yamljs'
import path from 'path'
import fs from 'fs'

const getSwaggerDocument = () => {
  // Tìm đường dẫn file swagger.yaml trong src/docs hoặc build/src/docs
  const candidates = [
    path.resolve(process.cwd(), 'src/docs/swagger.yaml'),
    path.resolve(__dirname, '../docs/swagger.yaml'),
    path.resolve(__dirname, '../../src/docs/swagger.yaml')
  ]

  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      return YAML.load(filePath)
    }
  }

  throw new Error('Không tìm thấy file swagger.yaml!')
}

export const setupSwagger = (app) => {
  try {
    const swaggerDocument = getSwaggerDocument()

    app.use(
      '/api-docs',
      swaggerUi.serve,
      swaggerUi.setup(swaggerDocument, {
        swaggerOptions: {
          withCredentials: true,
          persistAuthorization: true
        },
        customSiteTitle: 'Trello API Documentation'
      })
    )
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Lỗi cấu hình Swagger UI:', error.message)
  }
}
