/**统一返回的数据类型*/
class Result {
    constructor(code, msg, data) {
        this.code = code
        this.msg = msg
        // 只有 data 非 null/undefined 时才添加 data 字段
        if (data !== undefined && data !== null) {
            this.data = data;
        }
    }
    /** 请求成功 */
    static success(data = null) {
        let result = new Result(200, "请求成功", data)
        return result
    }
    /** 可自定义抛出异常，默认500状态码 */
    static error(code = 500, msg = "系统错误") {
        let result = new Result(code, msg)
        return result
    }
}
module.exports = Result