import request from "@/utils/http"
export class UsersService {
    //  获取用户信息
    static getUserInfo(params) {
        return request.get("/api/users", { params })
    }
    // 分页查询
    static getUsersPage(params) {
        return request.get("/api/users/page", { params })
    }
    // 添加用户
    static addUser(data) {
        return request.post({
            url: "/api/users",
            data
        })
    }
    // 修改用户
    static updateUser(data) {
        return request.put({
            url: "/api/users",
            data
        })
    }
    // 修改密码
    static updateUserPwd(data) {
        return request.put({
            url: "/api/users/pwd",
            data
        })
    }
    // 删除用户
    static delUser(params) {
        return request.del({
            url: `/api/users/${params}`
        })
    }
}