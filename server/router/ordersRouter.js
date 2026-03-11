const express = require('express')
const ordersRouter = express.Router()
const authJWT = require("../middleware/authJWT")
// 导入 ordersController
const ordersController = require('../controller/ordersController')

//  分页查询订单列表
ordersRouter.get('/page', authJWT, ordersController.getOrdersWithPagination)

// 修改订单
ordersRouter.put('/', authJWT, ordersController.updateOrder)

// 添加订单
ordersRouter.post('/', authJWT, ordersController.createOrder)

// 删除订单
ordersRouter.delete('/:id', authJWT, ordersController.delOrder)

module.exports = ordersRouter