// const { pool, router, Result } = require('../connect')
const express = require('express')
const loginRouter = express.Router()
// 导入 loginController
const loginController = require('../controller/loginController');
loginRouter.post('/login', loginController.handleLogin)

module.exports = loginRouter
