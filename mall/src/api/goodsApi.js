import request from "@/utils/http"
export class GoodsService{
    // 分页查询
    static getGoodsPage(params){
        return request.get("/api/goods/page", {params})
    }
    // 添加用户
    static addGoods(data){
        return request.post({
            url: "/api/goods",
            data
        })
    }
    // 修改用户
    static updateGoods(data){
        return request.put({
            url: "/api/goods",
            data
        })
    }
    // 删除用户
    static delGoods(params){
        return request.del({
            url:`/api/goods/${params}`
        })
    }
}