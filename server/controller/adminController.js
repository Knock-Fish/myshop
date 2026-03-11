const adminModel = require('../model/adminModel');
const Result = require("../common/result")
exports.getAdminInfo = async(req, res) => {
    const data = req.query.username
    const result = await adminModel.getAdminInfo(data)
    res.send(Result.success(result))
}

exports.getAdminWithPagination = async (req, res) => {
    // 获取分页参数，默认page=1, pageSize=10
    const pageNum = parseInt(req.query.pageNum) || 1
    const pageSize = parseInt(req.query.pageSize) || 10
    // 获取搜索的关键词，默认为''
    const keyword = req.query.keyword ?? ''
    // 调用用户模型获取分页数据
    const result = await adminModel.getAdminWithPagination(pageNum, pageSize, keyword)
    // 返回结果
    res.send(Result.success({
        list: result.data,
        pageNum,
        pageSize,
        total: result.total
    }))
}

exports.createAdmin = async (req, res) => {
    const data = req.body
    await adminModel.createAdmin(data)
    res.send(Result.success())
}

exports.updateAdmin = async (req, res) => {
    const data = req.body
    await adminModel.updateAdmin(data)
    res.send(Result.success())
}

exports.updateAdminPwd = async (req, res) => {
    const data = req.body
    await adminModel.updateAdminPwd(data)
    res.send(Result.success())
}

exports.delAdmin = async (req, res) => {
    const { id } = req.params
    await adminModel.delAdmin(id)
    res.send(Result.success())
}