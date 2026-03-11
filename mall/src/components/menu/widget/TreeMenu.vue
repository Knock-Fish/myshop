<template>
  <template v-for="item in props.menuData" :key="item.id">
    <!-- 无子菜单的情况 -->
    <el-menu-item v-if="!item.children || item.children.length === 0" :index="item.path">
      <el-icon v-if="item.icon">
        <SvgIcon :name="item.icon" :size="20"/>
      </el-icon>
      <span>{{ item.name }}</span>
    </el-menu-item>

    <!-- 有子菜单的情况 -->
    <el-sub-menu v-else :index="item.path">
      <template #title>
        <el-icon v-if="item.icon">
            <el-icon><CirclePlus /></el-icon>
        </el-icon>
        <span>{{ item.name }}</span>
      </template>
      <!-- 递归调用 TreeMenu -->
      <TreeMenu :menu-data="item.children" />
    </el-sub-menu>
  </template>
</template>

<script setup>
import TreeMenu from './TreeMenu.vue'

const props = defineProps({
  menuData: {
    type: Array,
    required: true,
    default: () => [],
  },
})
</script>