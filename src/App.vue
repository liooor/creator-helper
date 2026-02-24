<template>
  <div class="flex flex-col md:flex-row min-h-screen">
    <!-- 侧边导航栏 -->
    <Sidebar :activePage="activePage" @change-page="changePage" />
    
    <!-- 移动端底部导航 -->
    <MobileNav :activePage="activePage" @change-page="changePage" />
    
    <!-- 主内容区 -->
    <main class="flex-1 overflow-x-hidden overflow-y-auto pb-16 md:pb-0">
      <!-- 顶部标题栏 -->
      <Header :pageTitle="pageTitle" @toggleTheme="toggleTheme" />
      
      <!-- 页面内容 -->
      <div class="p-4 md:p-6">
        <GuidePage v-if="activePage === 'guide'" @navigateTo="changePage" />
        <PositioningPage v-if="activePage === 'positioning'" />
        <IdeasPage v-if="activePage === 'ideas'" @navigateTo="changePage" />
        <CreationPage v-if="activePage === 'creation'" />
        <SchedulePage v-if="activePage === 'schedule'" />
        <ProgressPage v-if="activePage === 'progress'" />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from './components/Sidebar.vue'
import MobileNav from './components/MobileNav.vue'
import Header from './components/Header.vue'
import GuidePage from './components/GuidePage.vue'
import PositioningPage from './components/PositioningPage.vue'
import IdeasPage from './components/IdeasPage.vue'
import CreationPage from './components/CreationPage.vue'
import SchedulePage from './components/SchedulePage.vue'
import ProgressPage from './components/ProgressPage.vue'

// 响应式数据
const activePage = ref('guide')
const pageTitle = ref('创作指南')
const isDarkTheme = ref(false)

// 方法
const changePage = (page) => {
  activePage.value = page
  // 更新页面标题
  const titleMap = {
    guide: '创作指南',
    positioning: '核心定位',
    ideas: '选题库',
    creation: '内容创作',
    schedule: '工作安排',
    progress: '工作进度'
  }
  pageTitle.value = titleMap[page] || '创作指南'
}

const toggleTheme = () => {
  isDarkTheme.value = !isDarkTheme.value
  // 实际项目中可添加暗色模式逻辑
  document.body.classList.toggle('bg-gray-900', isDarkTheme.value)
  document.body.classList.toggle('bg-white', !isDarkTheme.value)
  document.body.classList.toggle('text-white', isDarkTheme.value)
  document.body.classList.toggle('text-gray-800', !isDarkTheme.value)
}
</script>