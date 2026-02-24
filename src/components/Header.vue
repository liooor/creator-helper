<template>
  <header class="bg-white border-b border-gray-200 sticky top-0 z-10">
    <div class="flex items-center justify-between px-4 py-3">
      <h2 class="text-xl font-semibold text-gray-800">{{ pageTitle }}</h2>
      <div class="flex items-center space-x-2">
        <button class="btn-outline text-sm py-1.5" @click="handleThemeToggle">
          <i :class="['fa', isDark ? 'fa-sun-o' : 'fa-moon-o', 'mr-1']"></i>
          <span>{{ isDark ? '亮色模式' : '暗色模式' }}</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { defineProps, defineEmits, ref } from 'vue'

// 声明 props
const props = defineProps({
  pageTitle: {
    type: String,
    default: '创作者助手'
  }
})

// 正确声明 emit（关键修复）
const emit = defineEmits(['toggleTheme'])

const isDark = ref(false) // 可从父组件传递

// 处理主题切换
const handleThemeToggle = () => {
  isDark.value = !isDark.value
  emit('toggleTheme', isDark.value)
}
</script>

<style scoped>
header {
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}

button {
  cursor: pointer;
}
</style>