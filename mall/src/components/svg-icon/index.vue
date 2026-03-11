<template>
  <component 
    :is="svgComponent" 
    v-if="svgComponent"
    class="svg-icon"
    :style="{ width: size + 'px', height: size + 'px' }"
  />
</template>

<script setup>
import { ref, watch, defineProps } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: Number, default: 20 }
})

const svgComponent = ref(null)

const loadSvg = async () => {
  try {
    const module = await import(`@/assets/svg/${props.name}.svg`)
    svgComponent.value = module.default
  } catch (error) {
    console.error(`Failed to load SVG: ${props.name}`, error)
  }
}

watch(() => props.name, loadSvg, { immediate: true })
</script>

<style scoped>
.svg-icon {
  display: inline-block;
  vertical-align: middle;
  margin-right: 8px;
}
</style>