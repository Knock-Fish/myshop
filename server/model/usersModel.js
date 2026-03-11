const db = require('../config/db');
const getCurrentTime = require("../utils/getCurrentTime")
const generateDigitId = require("../utils/generateDigitId")
// 获取指定用户信息
exports.getUserInfo = (username) => {
    let sql = 'select id, username, avatar from users where username = ?'
    let data = db(sql, [username])
    return data;
}

// 分页查询
exports.getUsersWithPagination = async (pageNum, pageSize, keyword) => {
    // 计算偏移量
    let offset = (pageNum - 1) * pageSize
    const params = []
    // 查询总记录数
    let countQuery = 'select count(*) as total from users'
    let dataQuery = 'select * from users'

    // 处理搜索条件
    if (keyword && keyword.trim() !== '') {
        const searchTerm = `%${keyword.trim()}%`
        const whereClause = ' where username like ?'

        countQuery += whereClause
        dataQuery += whereClause

        params.push(searchTerm)
    }
    // 添加分页
    dataQuery += ' limit ? offset ?'
    params.push(pageSize, offset)

    // 执行查询
    const [countResult, users] = await Promise.all([
        db(countQuery, keyword && keyword.trim() !== '' ? [params[0]] : []),
        db(dataQuery, params)
    ]);
    return {
        data: users,
        pageNum,
        pageSize,
        total: countResult[0].total
    }
}
// 修改密码
exports.updateUserPwd = async ({ id, old_password, new_password }) => {
    let sql = `update users set password = ? where id = ? and password = ?`
    await db(sql, [new_password, id, old_password])
}
// 修改用户信息
exports.updateUser = async ({ id, username, password, avatar, phone }) => {
    let sql = `update users set username = ?, password = ?, avatar = ?, phone = ? where id = ?`
    await db(sql, [username, password, avatar, phone, id])
}
// 添加用户
exports.createUser = async ({ username, password, avatar, email, phone }) => {
    let sql = `insert into users (id, account, username, password, avatar, email, phone, created_at) values (?,?,?,?,?,?,?,?)`
    // 生成5位id
    let id = generateDigitId(5)
    // 获取当前添加时间
    let createdAt = getCurrentTime()
    // 生成9位账户id
    let account = generateDigitId(9)

    await db(sql, [id, account, username, password, avatar, email, phone, createdAt])
}
// 删除用户
exports.delUser = async (id) => {
    let sql = `delete from users where id = ?`
    await db(sql, [id])
}