import request from "@/utils/http"
export class LoginService {
    // 登录
    static login(params) {
        return request.post({
            url: '/login',
            params
        })
    }
}