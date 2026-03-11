import request from "@/utils/http"
export class AdminService {
    // 获取管理员信息
    static getAdminInfo(params) {
        return request.get("/api/admin", { params })
    }
    // 分页查询
    static getAdminPage(params) {
        return request.get("/api/admin/page", { params })
    }
    // 添加管理员
    static addAdmin(data) {
        return request.post({
            url: "/api/admin",
            data
        })
    }
    // 修改管理员信息
    static updateAdmin(data) {
        return request.put({
            url: "/api/admin",
            data
        })
    }
    // 修改密码
    static updateAdminPwd(data){
        return request.put({
            url: "/api/admin/pwd",
            data
        })
    }
    // 删除管理员
    static delAdmin(params) {
        return request.del({
            url: `/api/admin/${params}`
        })
    }
}