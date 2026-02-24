<template>
  <div class="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10">
    <div class="flex justify-around">
      <a
        v-for="item in navItems"
        :key="item.key"
        class="flex flex-col items-center py-3 px-4 flex-1 text-center"
        :class="{ 'text-primary': activePage === item.key }"
        @click.prevent="handleNavClick(item.key)"
      >
        <!-- 核心修复：合并所有 class 为单个 :class 数组 -->
        <i :class="['fa', item.icon, 'mb-1']"></i>
        <span class="text-xs">{{ item.label }}</span>
      </a>
    </div>
  </div>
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

// 正确声明事件触发
const emit = defineEmits(['change-page'])

// 导航菜单数据
const navItems = [
  { key: 'guide', label: '指南', icon: 'fa-book' },
  { key: 'positioning', label: '定位', icon: 'fa-compass' },
  { key: 'ideas', label: '选题', icon: 'fa-lightbulb-o' },
  { key: 'creation', label: '创作', icon: 'fa-pencil' },
  { key: 'schedule', label: '安排', icon: 'fa-calendar' },
  { key: 'progress', label: '进度', icon: 'fa-line-chart' }
]

// 导航点击事件处理
const handleNavClick = (pageKey) => {
  emit('change-page', pageKey)
}
</script>

<style scoped>
a {
  color: #6b7280;
  transition: color 0.2s ease;
}

a.text-primary {
  color: #3B82F6;
  font-weight: 500;
}

a:hover {
  color: #3B82F6;
}

i {
  font-size: 18px;
}
</style>