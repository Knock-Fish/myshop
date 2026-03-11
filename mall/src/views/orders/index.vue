<template>
    <Section v-model="keyword" placeholder="请输入订单号" :onReset="handleReset" :onSearch="handleSearch" :tableData="tableData"/>
    <!-- 表格 -->
    <el-card class="card" shadow="never">
        <div class="table-header">
            <el-button @click="handleAdd">新增订单</el-button>
        </div>
        <el-table :data="tableData">
            <el-table-column type="selection" width="55" />
            <el-table-column type="index" label="序号" min-width="70" />
            <el-table-column prop="order_no" label="订单号" min-width="110" show-overflow-tooltip/>
            <el-table-column prop="user_account" label="账户" min-width="90" />
            <el-table-column prop="total_amount" label="支付金额" min-width="90" />
            <el-table-column prop="address" label="收货地址" min-width="140" />
            <el-table-column prop="status" label="订单状态" min-width="80" />
            <el-table-column prop="create_at" label="创建时间" min-width="160" />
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
        <el-form ref="formRef" :model="data" label-width="auto" label-position="right">
            <el-form-item label="订单号" prop="order_no">
                <el-input v-model="data.order_no" type="name" style="width: 325px" placeholder="请输入订单号" />
            </el-form-item>
            <el-form-item label="用户账户" prop="user_account">
                <el-input v-model="data.user_account" type="name" style="width: 325px" placeholder="请输入账户" />
            </el-form-item>
            <el-form-item label="总金额" prop="total_amount">
                <el-input v-model="data.total_amount" type="name" style="width: 325px" placeholder="请输入总金额" />
            </el-form-item>
            <el-form-item label="收货地址" prop="address">
                <el-input v-model="data.address" type="name" style="width: 325px" placeholder="请输入收货地址" />
            </el-form-item>
            <el-form-item label="订单状态" prop="status">
                <el-select v-model="data.status" placeholder="请选择" style="width: 240px">
                    <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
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
import { OrdersService } from "@api/ordersApi"
import { ElMessage, ElMessageBox } from 'element-plus'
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
    order_no: '',
    user_account: '',
    total_amount: '',
    address: '',
    status: ''
})
const options = [
    {
        value: '待支付',
        label: '待支付',
    },
    {
        value: '已支付',
        label: '已支付',
    },
    {
        value: '已完成',
        label: '已完成',
    },
    {
        value: '已取消',
        label: '已取消',
    },
    {
        value: '已发货',
        label: '已发货',
    },
]
/** 新增订单 */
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
    OrdersService.addOrder(data)
    ElMessage({
        message: '提交成功',
        type: 'success',
    })
    setTimeout(() => {
        OrdersData()
    }, 500)
}
/** 编辑 */
const update = () => {
    dialogVisible.value = false
    OrdersService.updateOrder(data)
    ElMessage({
        message: '更新成功',
        type: 'success',
    })
    setTimeout(() => {
        OrdersData()
    }, 500)
}
/** 获取数据 */
const OrdersData = () => {
    OrdersService.getOrdersPage({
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
    const { id, order_no, user_account, total_amount, address, status } = row
    Object.assign(data, { id, order_no, user_account, total_amount, address, status });
    dialogVisible.value = true
}
/** 更新当前页码 */
const handleCurrentPageChange = (newPage) => {
    page.pageNum = newPage
    OrdersData()
}
/** 更新当前页条数 */
const handlePageSizeChange = (newSize) => {
    page.pageSize = newSize
    page.pageNum = 1
    OrdersData()
}
/** 搜索框 */
const handleSearch = () => {
    OrdersData()
}
/** 重置 */
const handleReset = () => {
    keyword.value = ""
    OrdersData()
}
/** 删除数据 */
const del = (id) => {
    ElMessageBox.confirm("删除数据后无法恢复，您确认删除吗？", "删除确认", { type: 'warning' }).then(() => {
        OrdersService.delOrder(id)
        ElMessage({
            message: '删除成功',
            type: 'success',
        })
        setTimeout(() => {
            OrdersData()
        }, 500)
    })
}
onMounted(() => {
    OrdersData()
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