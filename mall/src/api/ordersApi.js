import request from "@/utils/http"
export class OrdersService{
    // 分页查询
    static getOrdersPage(params){
        return request.get("/api/orders/page", {params})
    }
    // 添加订单
    static addOrder(data){
        return request.post({
            url: "/api/orders",
            data
        })
    }
    // 修改订单
    static updateOrder(data){
        return request.put({
            url: "/api/orders",
            data
        })
    }
    // 删除订单
    static delOrder(params){
        return request.del({
            url:`/api/orders/${params}`
        })
    }
}