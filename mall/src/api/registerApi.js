import request from "@/utils/http"
export class RegisterService {
    // 注册
    static register(params) {
        return request.post({
            url: '/register',
            params
        })
    }
}