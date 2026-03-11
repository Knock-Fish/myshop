const ordersModel = require("../model/ordersModel")
const Result = require("../common/result")

exports.getOrdersWithPagination = async (req, res) => {
    // 获取分页参数，默认page=1, pageSize=10
    const pageNum = parseInt(req.query.pageNum) || 1
    const pageSize = parseInt(req.query.pageSize) || 10
    // 获取搜索的关键词，默认为''
    const keyword = req.query.keyword ?? ''
    // 调用用户模型获取分页数据
    const result = await ordersModel.getOrdersWithPagination(pageNum, pageSize, keyword)
    // 返回结果
    res.send(Result.success({
        list: result.data,
        pageNum,
        pageSize,
        total: result.total
    }))
}

exports.createOrder = async(req, res) => {
    const data = req.body
    await ordersModel.createOrder(data)
    res.send(Result.success())
}

exports.updateOrder = async (req, res) => {
    const data = req.body
    await ordersModel.updateOrder(data)
    res.send(Result.success())
}

exports.delOrder = async (req, res) => {
    const { id } = req.params    // 获取url中的id
    await ordersModel.delOrder(id)
    res.send(Result.success())
}