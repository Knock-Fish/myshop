const multer = require('multer')
const path = require('path')
function multerFile(filePath) {
    // 配置multer
    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, path.join(__dirname, filePath))
        },
        filename: (req, file, cb) => {
            // 使用时间戳+随机数+原扩展名作为文件名
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
            const ext = path.extname(file.originalname)
            cb(null, file.fieldname + '-' + uniqueSuffix + ext)
        }
    })
    // 文件过滤器
    const fileFilter = (req, file, cb) => {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true)
        } else {
            cb(new Error('只允许上传 JPG/PNG/WEBP 格式的图片'), false)
        }
    }
    return multer({
        storage,
        fileFilter,
        limits: { fileSize: 5 * 1024 * 1024 } // 限制5MB
    })
}

module.exports = multerFile