<template>
    <Section v-model="keyword" placeholder="请输入管理员名称" :onReset="handleReset" :onSearch="handleSearch"
        :tableData="tableData" />
    <!-- 表格 -->
    <el-card class="card" shadow="never">
        <div class="table-header">
            <el-button @click="handleAdd">新增管理员</el-button>
        </div>
        <el-table :data="tableData">
            <el-table-column type="selection" width="55" />
            <el-table-column type="index" label="序号" min-width="70" />
            <el-table-column prop="admin_name" label="管理员名称" min-width="120" show-overflow-tooltip />
            <el-table-column prop="role" label="角色" min-width="150" show-overflow-tooltip />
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
            <el-form-item label="管理员名称" prop="admin_name">
                <el-input v-model="data.admin_name" type="name" style="width: 325px" placeholder="请输入用户名" />
            </el-form-item>
            <el-form-item label="设置密码" prop="password">
                <el-input v-model="data.password" type="name" style="width: 325px" placeholder="请输入密码" />
            </el-form-item>
            <el-form-item label="角色" prop="role">
                <el-select v-model="data.role" placeholder="Select" style="width: 240px">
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
import { AdminService } from "@api/adminApi"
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
    admin_name: '',
    password: '',
    role: '',
})
const rules = reactive({
    admin_name: [{ required: true, message: '请输入管理员名称', trigger: 'blur' }],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 8, message: '密码的长度至少8位', trigger: 'blur' },
    ],
    role:[{ required: true, message: '请选择角色', trigger: 'blur' }]
})
const options = [
    {
        value: '超级管理员',
        label: '超级管理员',
    },
    {
        value: '客服',
        label: '客服',
    }
]
/** 新增管理员 */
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
    AdminService.addAdmin(data)
    ElMessage({
        message: '提交成功',
        type: 'success',
    })
    setTimeout(() => {
        AdminData()
    }, 500)
}
/** 编辑 */
const update = () => {
    dialogVisible.value = false
    AdminService.updateAdmin(data)
    ElMessage({
        message: '更新成功',
        type: 'success',
    })
    setTimeout(() => {
        AdminData()
    }, 500)
}
/** 获取数据 */
const AdminData = () => {
    AdminService.getAdminPage({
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
    const { id, admin_name, password, role } = row
    Object.assign(data, { id, admin_name, password, role });
    dialogVisible.value = true
}
/** 更新当前页码 */
const handleCurrentPageChange = (newPage) => {
    page.pageNum = newPage
    AdminData()
}
/** 更新当前页条数 */
const handlePageSizeChange = (newSize) => {
    page.pageSize = newSize
    page.pageNum = 1
    AdminData()
}
/** 搜索框 */
const handleSearch = () => {
    AdminData()
}
/** 重置 */
const handleReset = () => {
    keyword.value = ""
    AdminData()
}
/** 删除数据 */
const del = (id) => {
    ElMessageBox.confirm("删除数据后无法恢复，您确认删除吗？", "删除确认", { type: 'warning' }).then(() => {
        AdminService.delAdmin(id)
        ElMessage({
            message: '删除成功',
            type: 'success',
        })
        setTimeout(() => {
            AdminData()
        }, 500)
    })
}
onMounted(() => {
    AdminData()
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