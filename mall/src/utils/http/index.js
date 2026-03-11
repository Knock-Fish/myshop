/**
 * 基于 Axios 的封装，支持 RESTful 风格的 API 调用（GET/POST/PUT/DELETE）
 */
import axios from 'axios'
import { useUserStore } from '@/stores/modules/user.js'
// 创建axios实例
const service = axios.create({
    baseURL: "http://127.0.0.1:3000/",
    timeout: 15000, // 请求超时时间(毫秒)
    transformResponse: [
        (data, headers) => {
            const contentType = headers['content-type']
            if (contentType && contentType.includes('application/json')) {
                try {
                    return JSON.parse(data)
                } catch {
                    return data
                }
            }
            return data
        }
    ]
})
// 添加请求拦截器
service.interceptors.request.use(
    (request) => {
        const { accessToken } = useUserStore()
        // 设置 token
        if (accessToken) {
            request.headers.set('Authorization', `Bearer ${accessToken}`)
        }
        // 根据请求数据类型设置 Content-Type
        if (request.data && !(request.data) && !request.headers['Content-Type']) {
            request.headers.set('Content-Type', 'application/json')
            request.data = JSON.stringify(request.data)
        }
        return request
    },
    (error) => {
        return Promise.reject(error)
    }
)
// 响应拦截器
service.interceptors.response.use(
    (response) => {
        const res = response.data;
        if (res.code !== 200) {
            console.error('Business Error:', res.msg);
            return Promise.reject(new Error(res.msg || 'Error'));
        }
        return res.data
    },
    (error) => {
        return Promise.reject(error)
    }
)
// 请求函数
async function request(config) {
    // 对 POST | PUT | DELETE 请求特殊处理
    if (config.method?.toUpperCase() === 'POST' ||
        config.method?.toUpperCase() === 'PUT' ||
        config.method?.toUpperCase() === 'DELETE') {
        if (config.params && !config.data) {
            config.data = config.params
            config.params = undefined
        }
    }
    const res = await service.request(config)
    return res
}
// API 方法集合
const api = {
    get(url, config) {
        return request({ ...config, url, method: 'GET' })
    },
    post(config) {
        return request({ ...config, method: 'POST' })
    },
    put(config) {
        return request({ ...config, method: 'PUT' })
    },
    del(config) {
        return request({ ...config, method: 'DELETE' })
    },
    request(config) {
        return request({ ...config })
    },
}
export default api