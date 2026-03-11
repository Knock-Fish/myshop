const usersModel = require('../model/usersModel');
const Result = require("../common/result")
exports.getUserInfo = async(req, res) => {
    const username = req.query.username
    const result = await usersModel.getUserInfo(username)
    return res.send(Result.success(result))
}

exports.getUsersWithPagination = async (req, res) => {
    // 获取分页参数，默认page=1, pageSize=10
    const pageNum = parseInt(req.query.pageNum) || 1
    const pageSize = parseInt(req.query.pageSize) || 10
    // 获取搜索的关键词，默认为''
    const keyword = req.query.keyword ?? ''
    // 调用用户模型获取分页数据
    const result = await usersModel.getUsersWithPagination(pageNum, pageSize, keyword)
    // 返回结果
    res.send(Result.success({
        list: result.data,
        pageNum,
        pageSize,
        total: result.total
    }))

};

exports.updateUser = async (req, res) => {
    const data = req.body
    await usersModel.updateUser(data)
    res.send(Result.success())
}
exports.updateUserPwd = async (req, res) => {
    const data = req.body
    await usersModel.updateUserPwd(data)
    res.send(Result.success())
}
exports.createUser = async (req, res) => {
    const data = req.body
    await usersModel.createUser(data)
    res.send(Result.success())
}

exports.delUser = async (req, res) => {
    const { id } = req.params    // 获取url中的id
    await usersModel.delUser(id)
    res.send(Result.success())
}