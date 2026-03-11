<template>
    <el-scrollbar>
        <el-menu default-active="2" :collapse="isCollapse" :collapse-transition="true" :router="true" @open="handleOpen"
            @close="handleClose">
            <div class="logo">
                <img :src="url" alt="" />
                <p :style="{ display: isCollapse ? 'none' : 'block' }">彩盒商城</p>
            </div>
            <TreeMenu :menuData="menuData" />
        </el-menu>
        <div class="modal" @click="handleModal" v-show="!isCollapse" />
    </el-scrollbar>
</template>

<script setup>
import { useMenuStore } from "@/stores/modules/menu.js"
import { useUserStore } from "@/stores/modules/user.js"
import TreeMenu from "./widget/TreeMenu.vue"
import { onMounted, ref, computed } from "vue"
const url = new URL("@imgs/logo.png", import.meta.url).href
const menuStore = useMenuStore()
const userStroe = useUserStore()
const isCollapse = computed(()=> menuStore.isCollapse)
const menuData = ref()
const handleModal = () => {
    menuStore.setIsCollapse(!isCollapse.value)
}
const initMenu = () => {
    if (!userStroe.info[0].role) {
        menuData.value = menuData.value = [
            {
                id: 1,
                name: "商品管理",
                path: 'goods',
                icon: "goods"
            },
            {
                id: 2,
                name: "订单列表",
                path: '/orders',
                icon: "order",
            }
        ]
    } else {
        menuData.value = [
            {
                id: 1,
                name: "管理员信息",
                path: '/admin',
                icon: "admin",
                role: true
            },
            {
                id: 2,
                name: "用户信息",
                path: 'users',
                icon: "user",
                role: true
            },
            {
                id: 3,
                name: "商品管理",
                path: 'goods',
                icon: "goods"
            },
            {
                id: 4,
                name: "订单列表",
                path: '/orders',
                icon: "order",
            }
        ]
    }
}
onMounted(() => {
    initMenu()
})
</script>
<style lang="scss" scoped>
@use "./style.scss";
</style>