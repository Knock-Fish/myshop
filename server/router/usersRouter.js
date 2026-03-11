const express = require('express');
const usersRouter = express.Router();
const authJWT = require("../middleware/authJWT")

// 导入 usersController
const usersController = require('../controller/usersController');

// 获取指定用户信息
usersRouter.get('/', authJWT, usersController.getUserInfo)

// 分页查询用户列表
usersRouter.get('/page', authJWT,  usersController.getUsersWithPagination)

// 修改用户
usersRouter.put('/', authJWT, usersController.updateUser)

// 修改密码
usersRouter.put('/pwd', authJWT, usersController.updateUserPwd)

// 添加用户
usersRouter.post('/', authJWT, usersController.createUser)

// 删除用户
usersRouter.delete('/:id', authJWT, usersController.delUser)
module.exports = usersRouter