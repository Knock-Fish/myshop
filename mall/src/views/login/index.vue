<template>
    <div class="body-login">
        <div class="login-container">
            <h1>{{ isRegister ? "欢迎注册" : "欢迎登录" }}</h1>
            <el-form ref="formRefLogin" v-if="!isRegister" :model="loginForm" label-width="auto" label-position="right">
                <el-form-item>
                    <el-input type="input" placeholder="请输入账号" v-model="loginForm.username"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-input type="password" placeholder="请输入密码" v-model="loginForm.password"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-select v-model="loginForm.role" placeholder="请选择角色" style="width: 240px">
                        <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
                    </el-select>
                </el-form-item>
            </el-form>
            <el-form ref="formRefRegister" v-else :rules="rules" :model="registerForm" label-width="auto"
                label-position="right">
                <el-form-item label="用户名" prop="username">
                    <el-input v-model="registerForm.username" type="name" style="width: 325px" placeholder="请输入用户名" />
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="registerForm.password" type="password" style="width: 325px" placeholder="请输入密码"
                        autocomplete="off" />
                </el-form-item>
                <el-form-item label="确认密码" prop="conPwd">
                    <el-input v-model="registerForm.conPwd" type="password" style="width: 325px" placeholder="请再次输入密码"
                        autocomplete="off" />
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                    <el-input v-model="registerForm.email" type="email" style="width: 325px" placeholder="请输入邮箱" />
                </el-form-item>
                <el-form-item label="手机号" prop="phone">
                    <el-input v-model="registerForm.phone" type="name" style="width: 325px" placeholder="请输入手机号" />
                </el-form-item>
            </el-form>
            <div style="display: flex; justify-content: space-between;">
                <el-button type="primary" @click="handleVerify">{{ isRegister ? "立即注册" : "登录" }}</el-button>
                <el-button type="primary" link @click="isRegister = !isRegister">{{ isRegister ? "登录" : "注册账号"
                    }}</el-button>
            </div>
        </div>
    </div>
</template>
<script setup>
import { reactive, ref } from 'vue'
import { useUserStore } from '@/stores/modules/user'
import { useRouter } from 'vue-router'
import { LoginService } from "@api/loginApi"
import { AdminService } from "@api/adminApi"
import { UsersService } from "@api/usersApi"
import { ElMessage } from 'element-plus'
const userStore = useUserStore()
const router = useRouter()
const formRefLogin = ref()
const formRefRegister = ref()
const isRegister = ref(false)
const loginForm = reactive({
    username: '',
    password: '',
    role: ''
})
const registerForm = reactive({
    username: '',
    password: '',
    conPwd: '',
    email: '',
    phone: '',
})
// 密码校验
const validatePass = (rule, value, callback) => {
    if (value === '') {
        callback(new Error('请输入密码'))
    } else {
        callback()
    }
}
const validatePass2 = (rule, value, callback) => {
    if (value === '') {
        callback(new Error('请再次输入密码'))
    } else if (value !== registerForm.password) {
        callback(new Error("两次密码不一致！"))
    } else {
        callback()
    }
}

const rules = reactive({
    username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    password: [
        { validator: validatePass, required: true, trigger: 'blur' },

    ],
    conPwd: [{ validator: validatePass2, required: true, trigger: 'blur' }],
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
const options = [
    {
        value: '超级管理员',
        label: '超级管理员',
    },
    {
        value: '客服',
        label: '客服',
    },
    {
        value: '普通用户',
        label: '普通用户',
    }
]
const handleVerify = async () => {
    if (isRegister) {
        if (!formRefLogin.value) return
        // 登录请求
        const { username, password, role } = loginForm
        const { token } = await LoginService.login({
            username,
            password,
            role
        })
        if (token == '') {
            throw new Error('Login failed - no token received')
        }
        // 存储token
        userStore.setToken(token)
        let userInfo = role == '普通用户' ?
        await UsersService.getUserInfo({ username }) :
        await AdminService.getAdminInfo({ username })
        // 存储用户信息
        userStore.setUserInfo(userInfo)
        userStore.setLoginStatus(true)
        ElMessage.success(`登录成功`)
        router.push('/goods')
    } else {
        if (!formRefRegister.value) return
        // 注册请求
        const { username, password, email, phone } = registerForm
        // 使用默认头像
        const avatar = "https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png"
        UsersService.addUser({ username, password, avatar, email, phone })
        ElMessage({
            message: '注册成功，正在返回登录',
            type: 'success',
        })
        isRegister.value = !isRegister.value
    }
}
</script>
<style scoped lang="scss">
.body-login {
    width: 100%;
    height: 100vh;
    background: url("@imgs/loginbg.png") no-repeat;
    background-size: cover;
    overflow: hidden;
}

.login-container {
    width: 400px;
    background-color: #fff;
    border: 1px solid #eaeaea;
    border-radius: 15px;
    padding: 35px 35px 15px 35px;
    box-shadow: 0 0 25px #cacaca;
    margin: 15% auto;

    h1 {
        text-align: center;
        margin-bottom: 20px;
        color: #505450;
    }
}
</style>