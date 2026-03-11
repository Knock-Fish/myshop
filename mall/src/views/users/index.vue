<template>
    <Section v-model="keyword" placeholder="请输入用户名" :onReset="handleReset" :onSearch="handleSearch"
        :tableData="tableData" />
    <!-- 表格 -->
    <el-card class="card" shadow="never">
        <div class="table-header">
            <el-button @click="handleAdd">新增用户</el-button>
        </div>
        <el-table :data="tableData">
            <el-table-column type="selection" width="55" />
            <el-table-column type="index" label="序号" min-width="70" />
            <el-table-column prop="account" label="账户" min-width="100" />
            <el-table-column prop="username" label="用户名" min-width="120" show-overflow-tooltip>
                <template #default="{ row }">
                    <img :src="row.avatar" alt=""
                        style="width: 40px; height: 40px; vertical-align: middle; border-radius: 50%;" />
                    <span class="table-font" style="margin-left: 5px;">{{ row.username }} </span>
                </template>
            </el-table-column>
            <el-table-column prop="email" label="邮箱" min-width="150" show-overflow-tooltip />
            <el-table-column prop="phone" label="手机号" min-width="110" />
            <el-table-column prop="created_at" label="注册时间" min-width="180" />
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
            <el-form-item label="用户名" prop="username">
                <el-input v-model="data.username" type="name" style="width: 325px" placeholder="请输入用户名" />
            </el-form-item>
            <el-form-item label="密码" prop="password">
                <el-input :disabled="pwdShow" v-model="data.password" type="name" style="width: 325px"
                    placeholder="请输入密码" />
            </el-form-item>
            <el-form-item label="邮箱" prop="email">
                <el-input v-model="data.email" type="email" style="width: 325px" placeholder="请输入邮箱" />
            </el-form-item>
            <el-form-item label="手机号" prop="phone">
                <el-input v-model="data.phone" type="name" style="width: 325px" placeholder="请输入手机号" />
            </el-form-item>
            <el-form-item label="头像" prop="avatar">
                <Upload :action="uploadApi" :accessToken="userStore.accessToken" v-model="data.avatar" />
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
import { UsersService } from "@api/usersApi"
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from "@/stores/modules/user"
const uploadApi = "http://localhost:3000/api/uploads/user-img"  // 上传地址
const userStore = useUserStore()
const dialogVisible = ref(false)    // 模态框
const formRef = ref(null)   // 表单实例
const tableData = ref([])   // 表格数据项
const pwdShow = ref(true)   // 禁止密码输入框
const keyword = ref('')    // 搜索关键词
const page = reactive({ // 分页
    total: 0,
    pageNum: 1,
    pageSize: 10,
})
const data = reactive({
    username: '',
    password: '',
    email: '',
    phone: '',
    avatar: 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'
})
const rules = reactive({
    username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 8, message: '密码的长度至少8位', trigger: 'blur' },
    ],
    email: [{
        required: true,
        message: '请输入邮箱地址',
        trigger: 'blur'
    },
    {
        type: 'email',
        message: '请输入正确的邮箱地址',
        trigger: ['blur', 'change']
    }],
    phone: [{
        required: true,
        message: '请输入手机号码',
        trigger: 'blur'
    },
    {
        pattern: /^1[3-9]\d{9}$/,
        message: '请输入正确的手机号码',
        trigger: 'blur'
    }]
})
/** 新增用户 */
const handleAdd = () => {
    dialogVisible.value = true
    pwdShow.value = false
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
    UsersService.addUser(data)
    ElMessage({
        message: '提交成功',
        type: 'success',
    })
    setTimeout(() => {
        UsersData()
    }, 500)
}
/** 编辑 */
const update = () => {
    dialogVisible.value = false
    UsersService.updateUser(data)
    ElMessage({
        message: '更新成功',
        type: 'success',
    })
    setTimeout(() => {
        UsersData()
    }, 500)
}
/** 获取数据 */
const UsersData = () => {
    UsersService.getUsersPage({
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
    pwdShow.value = true
    const { id, username, password, email, phone, avatar } = row
    Object.assign(data, { id, username, password, email, phone, avatar });
    dialogVisible.value = true
}
/** 更新当前页码 */
const handleCurrentPageChange = (newPage) => {
    page.pageNum = newPage
    UsersData()
}
/** 更新当前页条数 */
const handlePageSizeChange = (newSize) => {
    page.pageSize = newSize
    page.pageNum = 1
    UsersData()
}
/** 搜索框 */
const handleSearch = () => {
    UsersData()
}
/** 重置 */
const handleReset = () => {
    keyword.value = ""
    UsersData()
}
/** 删除数据 */
const del = (id) => {
    ElMessageBox.confirm("删除数据后无法恢复，您确认删除吗？", "删除确认", { type: 'warning' }).then(() => {
        UsersService.delUser(id)
        ElMessage({
            message: '删除成功',
            type: 'success',
        })
        setTimeout(() => {
            UsersData()
        }, 500)
    })
}
onMounted(() => {
    UsersData()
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