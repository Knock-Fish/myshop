const db = require('../config/db');
// 查找用户名已是否存在
exports.getUsername = async (username) => {
    let selectUsername = 'select username from users where username = ?'
    let user = await db(selectUsername, [username])
    return user
}