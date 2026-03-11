const express = require('express');
const goodsRouter = express.Router();
const authJWT = require("../middleware/authJWT")

// 导入 goodsController
const goodsController = require('../controller/goodsController')

// 分页查询商品列表
goodsRouter.get('/page', authJWT, goodsController.getGoodsWithPagination)

// 修改商品
goodsRouter.put('/', authJWT, goodsController.updateGoods)

// 添加商品
goodsRouter.post('/', authJWT, goodsController.createGoods)

// 删除商品
goodsRouter.delete('/:id', authJWT, goodsController.delGoods)
module.exports = goodsRouter