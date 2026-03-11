import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { useWindowSize } from '@vueuse/core'
/**
 * 菜单状态管理
 * 管理应用的菜单列表、首页路径、菜单宽度和动态路由移除函数
 */
export const useMenuStore = defineStore('menuStore', () => {
    /** 菜单宽度 */
    const menuWidth = ref('240px')
    /** 菜单折叠 */
    const isCollapse = ref(false)
    /** 使用 VueUse 监听窗口大小 */
    const { width } = useWindowSize()
    /** 菜单隐藏 */
    const isHide = ref(false)

    /**
     * 设置菜单宽度
     * @param width 菜单宽度值
     */
    const setMenuWidth = (width) => (menuWidth.value = width)
    /**
     * 设置菜单折叠
     * @param  菜单宽度值
     */
    const setIsCollapse = (collapse) => (isCollapse.value = collapse)
    /**
     * 设置响应式菜单
     */
    const initMenuState = () => {
        const currentWidth = width.value;
        // 移动端（<800px）
        if (currentWidth < 800) {
            isCollapse.value = true
            menuWidth.value = '0px'
            isHide.value = true
            return
        }

        // 平板/小屏幕桌面（800px-1024px）
        if (currentWidth >= 800 && currentWidth < 1024) {
            isCollapse.value = true // 或保持当前状态，根据需求决定
            menuWidth.value = '70px'
            isHide.value = false
            return
        }

        // 大屏幕桌面（>=1024px）
        if (currentWidth >= 1024) {
            if (isCollapse.value) { // 只有当前是折叠状态才展开
                isCollapse.value = false
            }
            isHide.value = false
            menuWidth.value = '240px'
        }
    }
    // 监听窗口变化，自动调整侧边栏
    watch(width, () => {
        initMenuState()
    })

    return {
        menuWidth,
        isCollapse,
        isHide,
        width,
        setMenuWidth,
        setIsCollapse,
    }
}, {
    persist: {
        key: 'menu',
        storage: localStorage
    }
})