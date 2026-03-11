<template>
    <div class="avatar">
        <el-dropdown>
            <span class="el-dropdown-link">
                <img src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" class="user">
            </span>
            <template #dropdown>
                <el-dropdown-menu>
                    <el-dropdown-item @click="handleUpdatePwd">修改密码</el-dropdown-item>
                    <el-dropdown-item @click="handleLoginOut">退出</el-dropdown-item>
                </el-dropdown-menu>
            </template>
        </el-dropdown>
    </div>
    <el-dialog style="width: 470px;" v-model="dialogVisible" modal modal-penetrable>
        <el-form ref="formRef" :model="data" label-width="auto" label-position="right">
            <el-form-item label="原密码" prop="oldPwd">
                <el-input v-model="data.oldPwd" type="password" style="width: 325px" placeholder="请输入原密码"
                    show-password />
            </el-form-item>
            <el-form-item label="新密码" prop="newPwd">
                <el-input v-model="data.newPwd" type="password" style="width: 325px" placeholder="请输入新密码"
                    show-password />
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
import { ref } from "vue"
import { useUserStore } from "@/stores/modules/user"
import { UsersService } from "@api/usersApi"
import { AdminService } from "@api/adminApi"
import { router } from '@/router';
import { reactive } from "vue";
import { ElMessage } from 'element-plus'
const userStore = useUserStore()
const dialogVisible = ref(false)    // 模态框
const formRef = ref(null)   // 表单实例
const data = reactive({
    oldPwd: '',
    newPwd: ''
})
/** 登出 */
const handleLoginOut = () => {
    userStore.logOut()
    router.push('/login')
}
/** 修改密码 */
const save = () => {
    dialogVisible.value = false
    formRef.value?.validate((valid) => {
        if (valid) {
            if (!userStore.info[0].role) {
                UsersService.updateUserPwd({
                    id: userStore.info[0].id,
                    old_password: data.oldPwd,
                    new_password: data.newPwd
                })
            } else {
                AdminService.updateAdminPwd({
                    id: userStore.info[0].id,
                    old_password: data.oldPwd,
                    new_password: data.newPwd
                })
            }

            ElMessage({
                message: '修改成功',
                type: 'success',
            })
        }
    })
}
const handleUpdatePwd = () => {
    dialogVisible.value = true
}
</script>

<style lang="scss" scoped>
.avatar {
    .el-dropdown-link {
        .user {
            width: 40px;
            height: 40px;
            border-radius: 50%;
        }
    }
}
</style>