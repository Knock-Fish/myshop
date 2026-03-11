const goodsModel = require('../model/goodsModel');
const Result = require("../common/result")
exports.getGoodsWithPagination = async (req, res) => {
    // 获取分页参数，默认page=1, pageSize=10
    const pageNum = parseInt(req.query.pageNum) || 1
    const pageSize = parseInt(req.query.pageSize) || 10
    // 获取搜索的关键词，默认为''
    const keyword = req.query.keyword ?? ''
    // 调用用户模型获取分页数据
    const result = await goodsModel.getGoodsWithPagination(pageNum, pageSize, keyword)
    // 返回结果
    res.send(Result.success({
        list: result.data,
        pageNum,
        pageSize,
        total: result.total
    }))

};

exports.updateGoods = async (req, res) => {
    const data = req.body
    await goodsModel.updateGoods(data)
    res.send(Result.success())
}

exports.createGoods = async (req, res) => {
    const data = req.body
    await goodsModel.createGoods(data)
    res.send(Result.success())
}

exports.delGoods = async (req, res) => {
    const { id } = req.params    // 获取url中的id
    await goodsModel.delGoods(id)
    res.send(Result.success())
}