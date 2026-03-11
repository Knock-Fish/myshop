const mysql = require('mysql2');
require('dotenv').config();
// 配置数据库
const option = {
    host: process.env.HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    port: process.env.PORT,
    database: process.env.DATABASE,
    connectTimeout: process.env.CONNECTTIMEOUT, // 连接超时
    multipleStatements: process.env.MULTIPLESTATEMENTS // 支持执行多条 sql 语句
}

let pool;
repool();

function repool() { // 断线重连机制，每隔3s重连一次
    pool = mysql.createPool({ // 创建连接池
        ...option,
        waitForConnections: true, // 当无连接池可用时，等待（true）还是报错（false）
        connectionLimit: 100, // 连接数限制
        queueLimit: 0  // 最大连接等待数（0为不限制）
    })
    pool.on('error', err => err.code === 'PROTOCOL_CONNECTION_LOST' && setTimeout(repool, 3000))
}

let db = function (sql, params = []) {
    return new Promise((resolve, reject) => {
        // 连接
        pool.getConnection((err, connection) => {
            if (err) {
                reject(err)
                return
            }
            connection.query(sql, params, (err, results) => {
                // 释放连接池
                connection.release();
                if (err) {reject(err) // 直接 reject，由调用者处理
                } else {
                    resolve(results)    // 返回查询结果
                }
            })
        })
    })
}
module.exports = db 