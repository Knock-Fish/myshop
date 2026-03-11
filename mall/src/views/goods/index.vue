<template>
    <Section v-model="keyword" placeholder="请输入商品名称" :onReset="handleReset" :onSearch="handleSearch" :tableData="tableData"/>
    <!-- 表格 -->
    <el-card class="card" shadow="never">
        <div class="table-header">
            <el-button @click="handleAdd">新增商品</el-button>
        </div>
        <el-table :data="tableData">
            <el-table-column type="selection" width="55" />
            <el-table-column type="index" label="序号" min-width="50" />
            <el-table-column prop="goods_name" label="商品名称" min-width="110" show-overflow-tooltip>
                <template #default="{ row }">
                    <img :src="row.image" alt=""
                        style="width: 40px; height: 40px; vertical-align: middle; border-radius: 5%;" />
                    <span class="table-font" style="margin-left: 5px;">{{ row.goods_name }} </span>
                </template>
            </el-table-column>
            <el-table-column prop="price" label="价格" min-width="50" />
            <el-table-column prop="stock" label="库存" min-width="60" />
            <el-table-column prop="description" label="介绍" min-width="150" show-overflow-tooltip/>
            <el-table-column prop="created_at" label="上架时间" min-width="180" />
            <el-table-column fixed="right" label="操作" min-width="100">
                <template #default="scope">
                    <el-button link type="danger" @click="del(scope.row.id)" size="small">
                        删除
                    </el-button>
                    <el-button link type="primary" @click="handleUpdate(scope.row)" size="small">编辑</el-button>
                </template>
            </el-table-column>
        </el-table>
        <template #footer>
            <div style="display: flex; justify-content: center;">
                <el-pagination background layout="prev, pager, next" @update:current-page="handleCurrentPageChange"
                    @update:page-size="handlePageSizeChange" v-model:total="page.total"
                    v-model:page-size="page.pageSize" v-model:current-page="page.pageNum" />
            </div>
        </template>
    </el-card>
    <!-- 模态框 -->
    <el-dialog style="width: 470px;" v-model="dialogVisible" modal modal-penetrable>
        <el-form ref="formRef" :rules="rules" :model="data" label-width="auto" label-position="right">
            <el-form-item label="商品名称" prop="goods_name">
                <el-input v-model="data.goods_name" type="name" style="width: 325px" placeholder="请输入商品名称" />
            </el-form-item>
            <el-form-item label="价格" prop="price">
                <el-input v-model="data.price" type="name" style="width: 325px"
                    placeholder="请输入商品价格" />
            </el-form-item>
            <el-form-item label="库存" prop="stock">
                <el-input v-model="data.stock" type="name" style="width: 325px" placeholder="请输入数量" />
            </el-form-item>
            <el-form-item label="商品描述" prop="description">
                <el-input v-model="data.description" style="width: 350px" type="textarea" :rows="3" repageSize="none" />
            </el-form-item>
            <el-form-item label="商品图片" prop="image">
                <Upload :action="uploadApi" :accessToken="userStore.accessToken" v-model="data.image" />
            </el-form-item>
        </el-form>

        <template #footer>
            <div class="dialog-footer">
                <el-button type="primary" @click="save">确定</el-button>
            </div>
        </template>
    </el-dialog>

</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import Section from "@comps/section/index.vue"
import Upload from "@comps/upload/index.vue"
import { GoodsService } from "@api/goodsApi"
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from "@/stores/modules/user"
const uploadApi = "http://localhost:3000/api/uploads/goods-img"  // 上传地址
const userStore = useUserStore()
const dialogVisible = ref(false)    // 模态框
const formRef = ref(null)   // 表单实例
const tableData = ref([])   // 表格数据项
const keyword = ref('')    // 搜索关键词
const page = reactive({ // 分页
    total: 0,
    pageNum: 1,
    pageSize: 10,
})
const data = reactive({
    goods_name: '',
    price: '',
    stock: '',
    description: '',
    image: ''
})
const rules = reactive({
    goods_name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
    price: [{ required: true, message: '请输入商品价格', trigger: 'blur' }],
    stock:[{ required: true, message: '请输入商品库存', trigger: 'blur' }],
    description:[{ required: true, message: '请输入商品介绍', trigger: 'blur' }]
})
/** 新增商品 */
const handleAdd = () => {
    dialogVisible.value = true
    // 遍历 data 对象，将所有字符串属性重置为空
    Object.keys(data).forEach(key => {
        if (typeof data[key] === 'string') {
            data[key] = '';
        }
    });
}
/** 添加/编辑 */
const save = () => {
    formRef.value?.validate((valid) => {
        if (valid) {
            data.id ? update() : add()
        }
    })
}
/** 添加 */
const add = () => {
    dialogVisible.value = false
    GoodsService.addGoods(data)
    ElMessage({
        message: '提交成功',
        type: 'success',
    })
    setTimeout(() => {
        GoodsData()
    }, 500)
}
/** 编辑 */
const update = () => {
    dialogVisible.value = false
    GoodsService.updateGoods(data)
    ElMessage({
        message: '更新成功',
        type: 'success',
    })
    setTimeout(() => {
        GoodsData()
    }, 500)
}
/** 获取数据 */
const GoodsData = () => {
    GoodsService.getGoodsPage({
        keyword: keyword.value,
        pageNum: page.pageNum,  // 当前页码
        pageSize: page.pageSize,    // 每页条数
    }).then((data) => {
        tableData.value = data.list
        page.total = data.total
    })
}
/** 编辑数据 */
const handleUpdate = (row) => {
    const { id, goods_name, price, stock, description, image } = row
    Object.assign(data, { id, goods_name, price, stock, description, image });
    dialogVisible.value = true
}
/** 更新当前页码 */
const handleCurrentPageChange = (newPage) => {
    page.pageNum = newPage
    GoodsData()
}
/** 更新当前页条数 */
const handlePageSizeChange = (newSize) => {
    page.pageSize = newSize
    page.pageNum = 1
    GoodsData()
}
/** 搜索框 */
const handleSearch = () => {
    GoodsData()
}
/** 重置 */
const handleReset = () => {
    keyword.value = ""
    GoodsData()
}
/** 删除数据 */
const del = (id) => {
    ElMessageBox.confirm("删除数据后无法恢复，您确认删除吗？", "删除确认", { type: 'warning' }).then(() => {
        GoodsService.delGoods(id)
        ElMessage({
            message: '删除成功',
            type: 'success',
        })
        setTimeout(() => {
            GoodsData()
        }, 500)
    })
}
onMounted(() => {
    GoodsData()
})
</script>

<style lang="scss" scoped>
.card {
    max-height: 600px;
    margin-top: 15px;
    padding: 0 10px;
    border-radius: 10px;

    .table-header {
        margin-bottom: 20px;
    }

    .el-table {
        width: 100%;
    }
}
</style>