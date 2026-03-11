const registerModel = require('../model/registerModel');
const usersModel = require('../model/usersModel');
const Result = require("../common/result")

exports.register = async(req, res) => {
    const data = req.body
    const result = await registerModel.getUsername(data.username)
    if(result.length == 0){
        usersModel.createUser(data)
        return res.send(Result.success())
    }
    return res.send(Result.error(409, "用户名已存在"))
}