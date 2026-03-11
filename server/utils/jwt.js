// 生成token
const jwt = require('jsonwebtoken')
require('dotenv').config();
const SECRET_KEY = process.env.SECRET_KEY
// 生成token
const createToken = (id, name) => jwt.sign(
        {userId: id, username: name},   // Payload（负载）
        SECRET_KEY, // 密钥
        { expiresIn: '24h' } // 过期时间
    )
module.exports = createToken