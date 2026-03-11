import { defineStore } from 'pinia'
import { router } from '@/router'
import { ref } from "vue"
/**
 * 用户状态管理
 */
export const useUserStore = defineStore('userStore', () => {
    // 用户信息
    const info = ref({})
    // 登录状态
    const isLogin = ref(false)
    // 访问令牌
    const accessToken = ref('')

    /**
     * 设置用户信息
     * @param newInfo 新的用户信息
     */
    const setUserInfo = (newInfo) => {
        info.value = newInfo
    }
    /**
     * 设置token
     */
    const setToken = (token) => {
        accessToken.value = token
    }

    /**
     * 设置登录状态
     * @param status 登录状态
     */
    const setLoginStatus = (status) => {
        isLogin.value = status
    }

    /**
     * 退出登录
     * 清空所有相关状态并跳转到登录页
     */
    const logOut = () => {
        // 清空信息
        info.value = {}
        // 重置登录状态
        isLogin.value = false
        // 清空访问令牌
        accessToken.value = ''
        // 跳转到登录页
        router.push('/login')
    }

    return {
        info,
        isLogin,
        accessToken,
        setToken,
        setUserInfo,
        setLoginStatus,
        logOut
    }
}, {
    persist: {
        key: 'user',
        storage: localStorage
    }
})