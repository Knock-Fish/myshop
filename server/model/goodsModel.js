const db = require('../config/db');
const generateDigitId = require("../utils/generateDigitId")
const getCurrentTime = require("../utils/getCurrentTime")
// 添加商品
exports.createGoods = async ({ goods_name, price, stock, description, image }) => {
    let sql = `insert into goods (id, goods_name, price, stock, description, image, created_at) values (?,?,?,?,?,?,?)`
    // 生成6位id
    let id = generateDigitId(6)
    // 上架时间
    let created_at = getCurrentTime()
    await db(sql, [id, goods_name, price, stock, description, image, created_at])
}
// 删除商品
exports.delGoods = async (id) => {
    let sql = `delete from goods where id = ?`
    await db(sql, [id])
}

// 分页查询
exports.getGoodsWithPagination = async (pageNum, pageSize, keyword) => {
    // 计算偏移量
    let offset = (pageNum - 1) * pageSize
    const params = []
    // 查询总记录数
    let countQuery = 'select count(*) as total from goods'
    let dataQuery = 'select * from goods'

    // 处理搜索条件
    if (keyword && keyword.trim() !== '') {
        const searchTerm = `%${keyword.trim()}%`
        const whereClause = ' where goods_name like ?'

        countQuery += whereClause
        dataQuery += whereClause

        params.push(searchTerm)
    }
    // 添加分页
    dataQuery += ' limit ? offset ?'
    params.push(pageSize, offset)

    // 执行查询
    const [countResult, goods] = await Promise.all([
        db(countQuery, keyword && keyword.trim() !== '' ? [params[0]] : []),
        db(dataQuery, params)
    ])
    return {
        data: goods,
        pageNum,
        pageSize,
        total: countResult[0].total
    }
}

// 修改商品信息
exports.updateGoods = async ({ id, goods_name, price, stock, description, image }) => {
    let sql = `update goods set 
    goods_name = ?, 
    price = ? , 
    stock = ?,
    description = ?,
    image = ?,
    where id = ?`
    await db(sql, [goods_name, price, stock, description, image, id])
}