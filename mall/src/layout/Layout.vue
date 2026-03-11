<template>
    <div class="layout-container">
        <Aside />
        <NavHeader />
        <div class="main">
            <div>
                <RouterView />
            </div>
        </div>
    </div>
</template>

<script setup lang='ts'>
import Aside from "@comps/menu/index.vue"
import NavHeader from "@comps/header/index.vue"
import { computed } from "vue"
import { useMenuStore } from "@/stores/modules/menu.js"
const menuStore = useMenuStore()
const menuWidth = computed(() => menuStore.menuWidth)
</script>

<style lang="scss" scoped>
.layout-container {
    position: relative;
    box-sizing: border-box;

    .main {
        box-sizing: border-box;
        padding-left: v-bind(menuWidth);
        padding-top: 85px;
        margin: 0 20px 20px 20px;
        transition: padding-left 0.4s ease;
    }
}
</style>