const express = require('express')
const app = express()
const cors = require('cors')
const Result = require("./common/result")
const usersRouter = require('./router/usersRouter')
const goodsRouter = require('./router/goodsRouter')
const loginRouter = require('./router/loginRouter')
const adminRouter = require('./router/adminRouter')
const uploadsRouter = require('./router/uploadsRouter')
const ordersRouter = require('./router/ordersRouter')
const registerRouter = require('./router/registerRouter')
// 使用内置的中间件（替代 body-parser）
app.use(express.json()); // 解析 JSON 请求体
app.use(express.urlencoded({ extended: false })); // 解析表单请求体

// 统一使用 cors() 中间件（移除手动设置的 CORS 头）
app.use(cors());

// 路由定义
app.use('/', loginRouter)
app.use('/', registerRouter)
app.use('/api/users', usersRouter)
app.use('/api/goods', goodsRouter)
app.use('/api/admin', adminRouter)
app.use('/api/uploads', uploadsRouter)
app.use('/api/orders', ordersRouter)
// 静态资源托管
app.use(express.static('public'))
// 错误处理
app.use((req, res, next) => {
  res.status(500).send(Result.error(500, "服务器内部错误"));
});

// 404 处理
app.use((req, res) => {
    res.status(404).send(Result.error(404, "接口不存在"));
});

// 启动服务器
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});