<template>
  <section id="progress" class="page-content animate-fade-in">
    <div class="max-w-5xl mx-auto">
      <div class="mb-8">
        <h3 class="text-2xl font-bold mb-4">创作者工作进度</h3>
        <p class="text-gray-600 mb-4">
          查看你的创作进度和数据统计，了解创作效率
        </p>
        <div class="line-element w-24"></div>
      </div>

      <!-- 数据概览 -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <!-- 已完成内容 -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">已完成内容</p>
              <h4 class="text-3xl font-bold mt-2">{{ stats.completedCount }}</h4>
            </div>
            <div class="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
              <i class="fa fa-check-circle text-xl"></i>
            </div>
          </div>
          <div class="mt-4">
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div 
                class="bg-green-500 h-2 rounded-full"
                :style="{ width: `${stats.completedRate}%` }"
              ></div>
            </div>
            <p class="text-xs text-gray-500 mt-2">完成率: {{ stats.completedRate }}%</p>
          </div>
        </div>
        
        <!-- 创作中内容 -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">创作中内容</p>
              <h4 class="text-3xl font-bold mt-2">{{ stats.inProgressCount }}</h4>
            </div>
            <div class="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
              <i class="fa fa-spinner text-xl"></i>
            </div>
          </div>
          <div class="mt-4">
            <p class="text-xs text-gray-500">占总选题: {{ stats.inProgressRate }}%</p>
          </div>
        </div>
        
        <!-- 待创作内容 -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">待创作内容</p>
              <h4 class="text-3xl font-bold mt-2">{{ stats.pendingCount }}</h4>
            </div>
            <div class="w-12 h-12 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center">
              <i class="fa fa-clock-o text-xl"></i>
            </div>
          </div>
          <div class="mt-4">
            <p class="text-xs text-gray-500">占总选题: {{ stats.pendingRate }}%</p>
          </div>
        </div>
        
        <!-- 按时完成率 -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">按时完成率</p>
              <h4 class="text-3xl font-bold mt-2">{{ stats.onTimeRate }}%</h4>
            </div>
            <div class="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
              <i class="fa fa-calendar-check-o text-xl"></i>
            </div>
          </div>
          <div class="mt-4">
            <p class="text-xs text-gray-500" :class="{ 'text-green-600': stats.onTimeRate >= 80, 'text-red-600': stats.onTimeRate < 60 }">
              {{ stats.onTimeRate >= 80 ? '优秀' : stats.onTimeRate >= 60 ? '良好' : '待提升' }}
            </p>
          </div>
        </div>
      </div>

      <!-- 图表区域 -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <!-- 内容类型分布 -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
          <h4 class="text-lg font-semibold mb-6">内容类型分布</h4>
          <div ref="categoryChart" class="w-full h-[300px]"></div>
        </div>
        
        <!-- 月度创作趋势 -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
          <h4 class="text-lg font-semibold mb-6">月度创作趋势</h4>
          <div ref="monthlyChart" class="w-full h-[300px]"></div>
        </div>
      </div>

      <!-- 近期完成列表 -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
        <div class="flex justify-between items-center mb-6">
          <h4 class="text-lg font-semibold">近期完成的创作</h4>
          <button class="btn-outline text-sm" @click="exportProgressReport">
            <i class="fa fa-download mr-2"></i>导出进度报告
          </button>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full min-w-[600px]">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left py-3 px-4 font-medium text-gray-600">标题</th>
                <th class="text-left py-3 px-4 font-medium text-gray-600">类别</th>
                <th class="text-left py-3 px-4 font-medium text-gray-600">完成日期</th>
                <th class="text-left py-3 px-4 font-medium text-gray-600">耗时</th>
                <th class="text-left py-3 px-4 font-medium text-gray-600">评分</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="(item, index) in recentCompletedIdeas"
                :key="index"
                class="border-b border-gray-100 hover:bg-gray-50"
              >
                <td class="py-3 px-4">{{ item.title }}</td>
                <td class="py-3 px-4">
                  <span class="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs">
                    {{ item.category }}
                  </span>
                </td>
                <td class="py-3 px-4 text-gray-600">{{ item.completedDate }}</td>
                <td class="py-3 px-4 text-gray-600">{{ item.timeSpent }}</td>
                <td class="py-3 px-4">
                  <div class="flex items-center">
                    <i 
                      v-for="star in 5"
                      :key="star"
                      class="fa fa-star text-yellow-400"
                      :class="{ 'text-gray-300': star > item.rating }"
                    ></i>
                    <span class="ml-2 text-sm">{{ item.rating }}.0</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div v-if="!recentCompletedIdeas.length" class="text-center py-12">
          <i class="fa fa-trophy text-4xl text-gray-300 mb-4"></i>
          <p class="text-gray-500">暂无已完成的创作记录</p>
        </div>
      </div>

      <!-- 创作效率分析 -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <h4 class="text-lg font-semibold mb-6">创作效率分析</h4>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h5 class="font-medium mb-4">创作建议</h5>
            <ul class="space-y-3">
              <li class="flex items-start">
                <i class="fa fa-lightbulb-o text-yellow-500 mt-1 mr-3"></i>
                <div>
                  <p class="font-medium">提升创作效率</p>
                  <p class="text-sm text-gray-600">你的{{ slowestCategory }}类内容创作耗时较长，建议提前规划和准备素材</p>
                </div>
              </li>
              <li class="flex items-start">
                <i class="fa fa-lightbulb-o text-yellow-500 mt-1 mr-3"></i>
                <div>
                  <p class="font-medium">优化发布节奏</p>
                  <p class="text-sm text-gray-600">建议保持每周{{ optimalFrequency }}篇的发布节奏，保持账号活跃度</p>
                </div>
              </li>
              <li class="flex items-start">
                <i class="fa fa-lightbulb-o text-yellow-500 mt-1 mr-3"></i>
                <div>
                  <p class="font-medium">内容类型平衡</p>
                  <p class="text-sm text-gray-600">你的{{ mostFrequentCategory }}类内容占比过高，建议适当增加其他类型内容</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div>
            <h5 class="font-medium mb-4">时间分配</h5>
            <div ref="timeAllocationChart" class="w-full h-[200px]"></div>
            <div class="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div class="flex items-center">
                <span class="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
                <span>选题构思 ({{ timeAllocation.idea }}%)</span>
              </div>
              <div class="flex items-center">
                <span class="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                <span>内容创作 ({{ timeAllocation.creation }}%)</span>
              </div>
              <div class="flex items-center">
                <span class="w-3 h-3 bg-purple-500 rounded-full mr-2"></span>
                <span>拍摄剪辑 ({{ timeAllocation.production }}%)</span>
              </div>
              <div class="flex items-center">
                <span class="w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>
                <span>发布推广 ({{ timeAllocation.promotion }}%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'

// 选题列表
const ideasList = ref([])

// 日程列表
const scheduleList = ref([])

// 统计数据
const stats = ref({
  totalCount: 0,
  completedCount: 0,
  inProgressCount: 0,
  pendingCount: 0,
  completedRate: 0,
  inProgressRate: 0,
  pendingRate: 0,
  onTimeRate: 0
})

// 最近完成的创作
const recentCompletedIdeas = ref([])

// 创作效率相关
const slowestCategory = ref('教程')
const mostFrequentCategory = ref('教程')
const optimalFrequency = ref(3)

// 时间分配
const timeAllocation = ref({
  idea: 20,
  creation: 40,
  production: 25,
  promotion: 15
})

// 图表引用
const categoryChart = ref(null)
const monthlyChart = ref(null)
const timeAllocationChart = ref(null)

// 计算统计数据
const calculateStats = () => {
  const total = ideasList.value.length
  const completed = ideasList.value.filter(item => item.status === 'completed').length
  const inProgress = ideasList.value.filter(item => item.status === 'in_progress').length
  const pending = ideasList.value.filter(item => item.status === 'pending').length
  
  // 计算按时完成率（模拟数据）
  let onTimeCount = 0
  let totalScheduled = 0
  
  scheduleList.value.forEach(schedule => {
    if (schedule.date <= new Date().toISOString().split('T')[0]) {
      totalScheduled++
      
      // 检查是否有对应的已完成选题
      const hasCompleted = ideasList.value.some(
        idea => idea.title.includes(schedule.title) && idea.status === 'completed'
      )
      
      if (hasCompleted) {
        onTimeCount++
      }
    }
  })
  
  const onTimeRate = totalScheduled > 0 ? Math.round((onTimeCount / totalScheduled) * 100) : 0
  
  stats.value = {
    totalCount: total,
    completedCount: completed,
    inProgressCount: inProgress,
    pendingCount: pending,
    completedRate: total > 0 ? Math.round((completed / total) * 100) : 0,
    inProgressRate: total > 0 ? Math.round((inProgress / total) * 100) : 0,
    pendingRate: total > 0 ? Math.round((pending / total) * 100) : 0,
    onTimeRate
  }
  
  // 生成最近完成的创作数据
  generateRecentCompletedIdeas()
  
  // 分析创作效率
  analyzeEfficiency()
}

// 生成最近完成的创作数据
const generateRecentCompletedIdeas = () => {
  const completedIdeas = ideasList.value
    .filter(item => item.status === 'completed')
    .sort((a, b) => {
      // 按创建时间倒序
      return new Date(b.createTime) - new Date(a.createTime)
    })
    .slice(0, 10)
  
  // 为每个完成的选题添加模拟数据
  recentCompletedIdeas.value = completedIdeas.map(idea => {
    // 模拟完成日期（创建日期+随机天数）
    const createDate = new Date(idea.createTime)
    const completedDate = new Date(createDate)
    completedDate.setDate(createDate.getDate() + Math.floor(Math.random() * 7) + 1)
    
    // 模拟耗时
    const hours = Math.floor(Math.random() * 8) + 2
    const timeSpent = `${hours}小时${Math.floor(Math.random() * 60)}分钟`
    
    // 模拟评分
    const rating = Math.floor(Math.random() * 2) + 4 // 4-5分
    
    return {
      ...idea,
      completedDate: completedDate.toISOString().split('T')[0],
      timeSpent,
      rating
    }
  })
}

// 分析创作效率
const analyzeEfficiency = () => {
  // 统计各类别数量
  const categoryCount = {}
  
  ideasList.value.forEach(idea => {
    if (idea.category) {
      categoryCount[idea.category] = (categoryCount[idea.category] || 0) + 1
    }
  })
  
  // 找出最多的类别
  let maxCount = 0
  let maxCategory = ''
  
  Object.entries(categoryCount).forEach(([category, count]) => {
    if (count > maxCount) {
      maxCount = count
      maxCategory = category
    }
  })
  
  mostFrequentCategory.value = maxCategory || '教程'
  
  // 模拟最慢的类别
  slowestCategory.value = Object.keys(categoryCount)[1] || '测评'
  
  // 计算最优发布频率
  const completedInMonth = recentCompletedIdeas.value.filter(idea => {
    const completedDate = new Date(idea.completedDate)
    const oneMonthAgo = new Date()
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1)
    
    return completedDate >= oneMonthAgo
  }).length
  
  optimalFrequency.value = Math.max(1, Math.round(completedInMonth / 4))
}

// 初始化图表
const initCharts = () => {
  // 1. 内容类型分布图表
  const categoryChartInstance = echarts.init(categoryChart.value)
  
  // 统计类别数据
  const categoryData = {}
  ideasList.value.forEach(idea => {
    if (idea.category) {
      categoryData[idea.category] = (categoryData[idea.category] || 0) + 1
    }
  })
  
  const categoryXData = Object.keys(categoryData)
  const categoryYData = Object.values(categoryData)
  
  categoryChartInstance.setOption({
    tooltip: {
      trigger: 'item'
    },
    series: [
      {
        name: '内容类型',
        type: 'pie',
        radius: ['40%', '70%'],
        data: categoryXData.map((name, index) => ({
          value: categoryYData[index],
          name
        })),
        label: {
          show: true,
          position: 'outside'
        }
      }
    ],
    color: ['#3B82F6', '#F97316', '#10B981', '#8B5CF6', '#EC4899', '#6B7280']
  })
  
  // 2. 月度创作趋势图表
  const monthlyChartInstance = echarts.init(monthlyChart.value)
  
  // 生成近6个月数据
  const months = []
  const completedData = []
  const plannedData = []
  
  for (let i = 5; i >= 0; i--) {
    const date = new Date()
    date.setMonth(date.getMonth() - i)
    
    const monthText = `${date.getMonth() + 1}月`
    months.push(monthText)
    
    // 模拟完成数量
    completedData.push(Math.floor(Math.random() * 8) + 2)
    
    // 模拟计划数量
    plannedData.push(Math.floor(Math.random() * 10) + 3)
  }
  
  monthlyChartInstance.setOption({
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['已完成', '计划'],
      top: 0
    },
    xAxis: {
      type: 'category',
      data: months
    },
    yAxis: {
      type: 'value',
      min: 0
    },
    series: [
      {
        name: '已完成',
        type: 'bar',
        data: completedData,
        itemStyle: {
          color: '#3B82F6'
        }
      },
      {
        name: '计划',
        type: 'line',
        data: plannedData,
        itemStyle: {
          color: '#F97316'
        }
      }
    ]
  })
  
  // 3. 时间分配图表
  const timeAllocationChartInstance = echarts.init(timeAllocationChart.value)
  
  timeAllocationChartInstance.setOption({
    tooltip: {
      trigger: 'item'
    },
    series: [
      {
        name: '时间分配',
        type: 'pie',
        radius: ['40%', '70%'],
        data: [
          { value: timeAllocation.value.idea, name: '选题构思' },
          { value: timeAllocation.value.creation, name: '内容创作' },
          { value: timeAllocation.value.production, name: '拍摄剪辑' },
          { value: timeAllocation.value.promotion, name: '发布推广' }
        ],
        label: {
          show: true,
          position: 'outside',
          formatter: '{b}: {c}%'
        }
      }
    ],
    color: ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B']
  })
  
  // 响应窗口大小变化
  window.addEventListener('resize', () => {
    categoryChartInstance.resize()
    monthlyChartInstance.resize()
    timeAllocationChartInstance.resize()
  })
}

// 导出进度报告
const exportProgressReport = () => {
  // 生成报告内容
  const report = {
    generateTime: new Date().toISOString(),
    stats: stats.value,
    recentCompleted: recentCompletedIdeas.value,
    timeAllocation: timeAllocation.value,
    suggestions: [
      `提升${slowestCategory.value}类内容创作效率`,
      `保持每周${optimalFrequency.value}篇的发布节奏`,
      `平衡${mostFrequentCategory.value}类内容占比`
    ]
  }
  
  // 导出为JSON文件
  const exportData = JSON.stringify(report, null, 2)
  const blob = new Blob([exportData], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  
  const a = document.createElement('a')
  a.href = url
  a.download = `创作进度报告_${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  
  URL.revokeObjectURL(url)
  ElMessage.success('进度报告导出成功！')
}

// 加载数据
const loadData = () => {
  // 加载选题列表
  const savedIdeas = localStorage.getItem('ideasList')
  if (savedIdeas) {
    ideasList.value = JSON.parse(savedIdeas)
  }
  
  // 加载日程列表
  const savedSchedules = localStorage.getItem('scheduleList')
  if (savedSchedules) {
    scheduleList.value = JSON.parse(savedSchedules)
  }
  
  // 计算统计数据
  calculateStats()
}

// 初始化
onMounted(() => {
  loadData()
  
  // 等待DOM渲染完成后初始化图表
  setTimeout(() => {
    initCharts()
  }, 100)
})
</script>