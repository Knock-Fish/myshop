const loginModel = require('../model/loginModel');
const Result = require('../common/result')
const createToken = require("../utils/jwt")

exports.handleLogin = async (req, res) => {
    let { username, password, role } = req.body
    // 判断用户名不能为空
    if (!username) {
        return res.send(Result.error(400, "用户名不能为空"))
    }
    let data = role === '普通用户' ? 
    await loginModel.getUserInfo(username) : 
    await loginModel.getAdminInfo(username)
    // 判断密码是否正确
    if (password != data[0].password) {
        return res.send(Result.error(401, '密码错误'))
    }

    // 登录成功返回token
    const token = createToken(data[0].id, data[0].admin_name)
    return res.send(Result.success({token}))
}