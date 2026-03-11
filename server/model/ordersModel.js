const db = require('../config/db')
const generateDigitId = require("../utils/generateDigitId")
const getCurrentTime = require("../utils/getCurrentTime")
// 分页查询
exports.getOrdersWithPagination = async (pageNum, pageSize, keyword) => {
    // 计算偏移量
    let offset = (pageNum - 1) * pageSize
    const params = []
    // 查询总记录数
    let countQuery = 'select count(*) as total from orders'
    let dataQuery = 'select * from orders'

    // 处理搜索条件
    if (keyword && keyword.trim() !== '') {
        const searchTerm = `%${keyword.trim()}%`
        const whereClause = ' where order_no like ?'

        countQuery += whereClause
        dataQuery += whereClause

        params.push(searchTerm)
    }
    // 添加分页
    dataQuery += ' limit ? offset ?'
    params.push(pageSize, offset)

    // 执行查询
    const [countResult, orders] = await Promise.all([
        db(countQuery, keyword && keyword.trim() !== '' ? [params[0]] : []),
        db(dataQuery, params)
    ]);
    return {
        data: orders,
        pageNum,
        pageSize,
        total: countResult[0].total
    }
}

// 创建订单
exports.createOrder = async ({ user_account, total_amount, address, status }) => {
    let sql = `insert into orders (id, order_no, user_account, total_amount, address, status, create_at) values (?,?,?,?,?,?,?)`
    // 生成4位id
    let id = generateDigitId(4)
    // 生成订单号
    let order_no = generateDigitId(11)
    // 创建时间
    let create_at = getCurrentTime()
    await db(sql, [id, order_no, user_account, total_amount, address, status, create_at])
}

// 修改订单
exports.updateOrder = async ({ id, order_no, user_account, total_amount, address, status }) => {
    let sql = `update orders set 
    order_no = ?, 
    user_account = ?, 
    total_amount = ?, 
    address = ?, 
    status = ? 
    where id = ?`
    await db(sql, [order_no, user_account, total_amount, address, status, id])
}

// 删除订单
exports.delOrder = async (id) => {
    let sql = `delete from orders where id = ?`
    await db(sql, [id])
}
