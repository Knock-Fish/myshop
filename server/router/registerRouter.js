const express = require('express');
const registerRouter = express.Router();
const authJWT = require("../middleware/authJWT")

// 导入 registerController
const registerController = require('../controller/registerController')

// 注册
registerRouter.post("/register", registerController.register)

module.exports = registerRouter