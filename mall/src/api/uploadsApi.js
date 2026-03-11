import request from "@/utils/http"
export class UploadsService {
    // 上传头像
    static uploadAvatar(data){
        return request.post({
            url:"/api/uploads/user-img",
            data
        })
    }
    // 上传商品图片
    static uploadGoods(data){
        return request.post({
            url:"/api/uploads/goods-img",
            data
        })
    }
}