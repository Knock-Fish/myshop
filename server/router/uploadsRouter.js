const express = require('express')
const uploadsRouter = express.Router()
const authJWT = require("../middleware/authJWT")
const multerFile = require("../middleware/multerFile")
// 导入 uploadsController
const uploadsController = require('../controller/uploadsController')


// 上传商品图片
uploadsRouter.post(
    "/goods-img", 
    multerFile('../public/uploads/goods').single('image'), 
    authJWT, 
    uploadsController.goodsImg
)
// 上传用户头像
uploadsRouter.post(
    "/user-img", 
    multerFile('../public/uploads/avatar').single('image'), 
    authJWT, 
    uploadsController.userImg
)

module.exports = uploadsRouter