const db = require('../config/db');
// 查询用户信息
exports.getUserInfo = (username) => {
    let sql = 'select * from users where username = ?'
    let data = db(sql, [username])
    return data
}
// 查询管理员信息
exports.getAdminInfo = (admin_name) => {
    let sql = 'select * from admin where admin_name = ?'
    let data = db(sql, [admin_name])
    return data
}