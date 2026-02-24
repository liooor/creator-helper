<template>
  <aside class="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 p-4">
    <div class="flex items-center justify-center mb-8 mt-4">
      <h1 class="text-2xl font-bold text-primary">创作者助手</h1>
    </div>
    
    <nav class="flex-1">
      <ul>
        <li v-for="item in navItems" :key="item.key" class="mb-2">
          <a
            class="flex items-center px-4 py-3 rounded-lg transition-colors"
            :class="{ 'bg-primary/10 text-primary': activePage === item.key, 'text-gray-700 hover:bg-gray-100': activePage !== item.key }"
            @click.prevent="handleNavClick(item.key)"
          >
            <i :class="['fa', item.icon, 'mr-3']"></i>
            <span>{{ item.label }}</span>
          </a>
        </li>
      </ul>
    </nav>
    
    <div class="mt-auto pt-4 border-t border-gray-200">
      <p class="text-center text-sm text-gray-500">创作者助手 v1.0</p>
    </div>
  </aside>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

// 声明 props
const props = defineProps({
  activePage: {
    type: String,
    default: 'guide'
  }
})

// 正确声明 emit（关键修复）
const emit = defineEmits(['change-page'])

const navItems = [
  { key: 'guide', label: '创作指南', icon: 'fa-book' },
  { key: 'positioning', label: '核心定位', icon: 'fa-compass' },
  { key: 'ideas', label: '选题库', icon: 'fa-lightbulb-o' },
  { key: 'creation', label: '内容创作', icon: 'fa-pencil' },
  { key: 'schedule', label: '工作安排', icon: 'fa-calendar' },
  { key: 'progress', label: '工作进度', icon: 'fa-line-chart' }
]

// 处理导航点击
const handleNavClick = (pageKey) => {
  emit('change-page', pageKey)
}
</script>

<style scoped>
a {
  display: flex;
  align-items: center;
  width: 100%;
}

i {
  font-size: 16px;
  width: 20px;
  text-align: center;
}
</style>