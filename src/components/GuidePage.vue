<template>
  <section id="guide" class="page-content animate-fade-in">
    <div class="max-w-4xl mx-auto">
      <div class="mb-8">
        <h3 class="text-2xl font-bold mb-4">创作者助手使用指南</h3>
        <p class="text-gray-600 mb-4">
          欢迎使用创作者助手！这个工具将帮助你系统化地规划和管理你的创作内容，
          从定位分析到选题创作，再到进度跟踪，一站式解决你的创作难题。
        </p>
        <div class="line-element w-24"></div>
      </div>

      <!-- 功能介绍 -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 card-hover">
          <div class="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
            <i class="fa fa-compass text-xl"></i>
          </div>
          <h4 class="text-lg font-semibold mb-2">核心定位</h4>
          <p class="text-gray-600 mb-4">
            明确你的创作方向和目标受众，建立清晰的个人品牌定位，让你的内容更有辨识度。
          </p>
          <button class="btn-outline" @click="navigateTo('positioning')">
            开始定位 <i class="fa fa-arrow-right ml-2"></i>
          </button>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 card-hover">
          <div class="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
            <i class="fa fa-lightbulb-o text-xl"></i>
          </div>
          <h4 class="text-lg font-semibold mb-2">选题库管理</h4>
          <p class="text-gray-600 mb-4">
            收集和管理你的创作灵感，建立系统化的选题库，再也不用担心没有内容可做。
          </p>
          <button class="btn-outline" @click="navigateTo('ideas')">
            管理选题 <i class="fa fa-arrow-right ml-2"></i>
          </button>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 card-hover">
          <div class="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
            <i class="fa fa-pencil text-xl"></i>
          </div>
          <h4 class="text-lg font-semibold mb-2">内容创作</h4>
          <p class="text-gray-600 mb-4">
            基于选题库进行内容创作，支持多种创作模式，AI辅助生成，提高创作效率。
          </p>
          <button class="btn-outline" @click="navigateTo('creation')">
            开始创作 <i class="fa fa-arrow-right ml-2"></i>
          </button>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 card-hover">
          <div class="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
            <i class="fa fa-line-chart text-xl"></i>
          </div>
          <h4 class="text-lg font-semibold mb-2">进度跟踪</h4>
          <p class="text-gray-600 mb-4">
            跟踪你的创作进度，分析创作效率，优化你的创作流程和时间管理。
          </p>
          <button class="btn-outline" @click="navigateTo('progress')">
            查看进度 <i class="fa fa-arrow-right ml-2"></i>
          </button>
        </div>
      </div>

      <!-- 使用流程 -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-10">
        <h4 class="text-lg font-semibold mb-6">使用流程</h4>
        <div class="relative">
          <!-- 连接线 -->
          <div class="absolute left-8 top-8 bottom-8 w-0.5 bg-gray-200"></div>
          
          <div class="space-y-8 relative">
            <div class="flex items-start">
              <div class="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 z-10">
                <span class="text-xl font-bold">1</span>
              </div>
              <div class="ml-6">
                <h5 class="text-base font-semibold mb-2">设置核心定位</h5>
                <p class="text-gray-600">
                  首先设置你的创作领域、目标受众和内容风格，这是所有创作的基础。
                </p>
              </div>
            </div>
            
            <div class="flex items-start">
              <div class="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 z-10">
                <span class="text-xl font-bold">2</span>
              </div>
              <div class="ml-6">
                <h5 class="text-base font-semibold mb-2">建立选题库</h5>
                <p class="text-gray-600">
                  收集和整理创作灵感，建立丰富的选题库，为后续创作提供充足的素材。
                </p>
              </div>
            </div>
            
            <div class="flex items-start">
              <div class="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 z-10">
                <span class="text-xl font-bold">3</span>
              </div>
              <div class="ml-6">
                <h5 class="text-base font-semibold mb-2">安排创作计划</h5>
                <p class="text-gray-600">
                  根据选题库制定详细的创作计划，合理安排时间，提高创作效率。
                </p>
              </div>
            </div>
            
            <div class="flex items-start">
              <div class="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 z-10">
                <span class="text-xl font-bold">4</span>
              </div>
              <div class="ml-6">
                <h5 class="text-base font-semibold mb-2">执行创作任务</h5>
                <p class="text-gray-600">
                  按照计划进行内容创作，使用AI辅助工具提高创作质量和效率。
                </p>
              </div>
            </div>
            
            <div class="flex items-start">
              <div class="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 z-10">
                <span class="text-xl font-bold">5</span>
              </div>
              <div class="ml-6">
                <h5 class="text-base font-semibold mb-2">跟踪创作进度</h5>
                <p class="text-gray-600">
                  实时跟踪创作进度，分析数据，不断优化你的创作流程和内容策略。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 开始使用 -->
      <div class="text-center">
        <button class="btn-primary text-lg px-8 py-3" @click="navigateTo('positioning')">
          开始使用 <i class="fa fa-rocket ml-2"></i>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { defineEmits } from 'vue'

// 正确声明 emit（关键修复）
const emit = defineEmits(['navigateTo'])

// 导航到指定页面
const navigateTo = (pageKey) => {
  emit('navigateTo', pageKey)
}
</script>