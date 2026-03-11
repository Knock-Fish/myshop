const db = require('../config/db')
const generateDigitId = require("../utils/generateDigitId")
// 获取管理员信息
exports.getAdminInfo = async (admin_name) => {
    let sql = "select id, admin_name, role from admin where admin_name = ?"
    return await db(sql, [admin_name])
}

// 分页查询
exports.getAdminWithPagination = async (pageNum, pageSize, keyword) => {
    // 计算偏移量
    let offset = (pageNum - 1) * pageSize
    const params = []
    // 查询总记录数
    let countQuery = 'select count(*) as total from admin'
    let dataQuery = 'select * from admin'

    // 处理搜索条件
    if (keyword && keyword.trim() !== '') {
        const searchTerm = `%${keyword.trim()}%`
        const whereClause = ' where admin_name like ?'

        countQuery += whereClause
        dataQuery += whereClause

        params.push(searchTerm)
    }
    // 添加分页
    dataQuery += ' limit ? offset ?'
    params.push(pageSize, offset)

    // 执行查询
    const [countResult, admin] = await Promise.all([
        db(countQuery, keyword && keyword.trim() !== '' ? [params[0]] : []),
        db(dataQuery, params)
    ]);
    return {
        data: admin,
        pageNum,
        pageSize,
        total: countResult[0].total
    }
}

// 添加管理员
exports.createAdmin = async ({ admin_name, password, role }) => {
    let sql = `insert into admin (id, admin_name, password, role) values (?,?,?,?)`
    // 生成4位id
    let id = generateDigitId(4)
    await db(sql, [id, admin_name, password, role])
}

// 修改管理员
exports.updateAdmin = async ({ id, admin_name, password, role }) => {
    let sql = `update admin set admin_name = ?, password = ?, role = ? where id = ?`
    await db(sql, [admin_name, password, role, id])
}

// 修改密码
exports.updateAdminPwd = async ({ id, old_password, new_password }) => {
    let sql = `update admin set password = ? where id = ? and password = ?`
    await db(sql, [new_password, id, old_password])
}

// 删除管理员
exports.delAdmin = async (id) => {
    let sql = `delete from admin where id = ?`
    await db(sql, [id])
}
