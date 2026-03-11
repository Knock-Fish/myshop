<template>
    <div class="header-container">
        <div class="left">
            <div
                class="icon-btn"
                @click="handleMenu"
            >
                <el-icon>
                    <Operation />
                </el-icon>
            </div>
            <div
                class="icon-btn"
                @click="handleRefresh"
            >
                <el-icon>
                    <Refresh />
                </el-icon>
            </div>
            <Breadcrumb class="breadcrumb" />
        </div>
        <div class="right">
            <div
                class="icon-btn"
                @click="toggleFullscreen"
            >
                <el-icon :color="fullScreen ? '#409efc' : '#000000'">
                    <FullScreen/>
                </el-icon>
            </div>
            <Avatar />
        </div>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia';
import { useMenuStore } from "@/stores/modules/menu"
import { useFullscreen } from '@vueuse/core'
import Breadcrumb from "./widget/Breadcrumb.vue"
import Avatar from "./widget/Avatar.vue"

const { toggle } = useFullscreen()
const menuStore = useMenuStore()
const { isCollapse } = storeToRefs(menuStore)   // 菜单显示隐藏
const fullScreen = ref(false)  // 控制全屏
const menuWidth = computed(() => menuStore.menuWidth)
const isHide = computed(() => menuStore.isHide)
/** 菜单状态 */
const handleMenu = () => {
    if (!isHide.value) {
        let width = isCollapse.value ? "240px" : "70px"
        menuStore.setIsCollapse(!isCollapse.value)
        menuStore.setMenuWidth(width)
    } else {
        menuStore.setIsCollapse(!isCollapse.value)
    }
}
/** 刷新当前页面 */
const handleRefresh = () => {
    window.location.reload();
}
/** 全屏 */
const toggleFullscreen = () => {
    fullScreen.value = !fullScreen.value
    toggle()
}
</script>

<style lang="scss" scoped>
@use "./style";

// 菜单折叠或展开后重新计算顶部导航栏宽度
.header-container {
    width: calc(100% - v-bind(menuWidth));
}
</style>
