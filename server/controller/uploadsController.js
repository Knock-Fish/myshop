const Result = require('../common/result')
const path = require('path')
const fs = require('fs')
require('dotenv').config();
// 确保上传目录存在
// const uploadDir = path.join(__dirname, '../public/uploads')
// if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true })
// }
exports.goodsImg = (req, res) => {
    if (!req.file) {
        return res.send(Result.error('请选择要上传的图片'))
    }
    // 构建图片访问URL
    const imgUrl = `${process.env.SERVER}/uploads/goods/${req.file.filename}`
    res.send(Result.success({
        url: imgUrl
    }))
}
exports.userImg = (req, res) => {
    if (!req.file) {
        return res.send(Result.error('请选择要上传的图片'))
    }
    // 构建图片访问URL
    const imgUrl = `${process.env.SERVER}/uploads/avatar/${req.file.filename}`
    res.send(Result.success({
        url: imgUrl
    }))
}