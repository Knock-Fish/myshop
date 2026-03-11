const express = require('express')
const adminRouter = express.Router()
const authJWT = require("../middleware/authJWT")
// 导入 adminController
const adminController = require('../controller/adminController');

adminRouter.get('/', authJWT, adminController.getAdminInfo)

adminRouter.post('/', authJWT, adminController.createAdmin)

adminRouter.get('/page', authJWT, adminController.getAdminWithPagination)

adminRouter.put('/', authJWT, adminController.updateAdmin)

adminRouter.put('/pwd', authJWT, adminController.updateAdminPwd)

adminRouter.delete('/:id', authJWT, adminController.delAdmin)
module.exports = adminRouter
