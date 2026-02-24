<template>
  <section id="schedule" class="page-content animate-fade-in">
    <div class="max-w-5xl mx-auto">
      <div class="mb-8">
        <h3 class="text-2xl font-bold mb-4">创作者工作安排</h3>
        <p class="text-gray-600 mb-4">
          规划你的创作时间，合理安排工作进度，提高创作效率
        </p>
        <div class="line-element w-24"></div>
      </div>

      <!-- 时间范围选择 -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
        <div class="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div class="flex items-center gap-4">
            <button
              class="btn-outline"
              :class="{ 'bg-primary text-white': timeRange === 'week' }"
              @click="setTimeRange('week')"
            >
              本周
            </button>
            <button
              class="btn-outline"
              :class="{ 'bg-primary text-white': timeRange === 'month' }"
              @click="setTimeRange('month')"
            >
              本月
            </button>
            <button
              class="btn-outline"
              :class="{ 'bg-primary text-white': timeRange === 'custom' }"
              @click="setTimeRange('custom')"
            >
              自定义
            </button>
          </div>

          <div v-if="timeRange === 'custom'" class="flex gap-4 w-full md:w-auto">
            <el-date-picker
              v-model="customStartDate"
              type="date"
              placeholder="开始日期"
              class="w-full md:w-40"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
            />
            <el-date-picker
              v-model="customEndDate"
              type="date"
              placeholder="结束日期"
              class="w-full md:w-40"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
            />
            <button class="btn-outline" @click="applyCustomRange">
              应用
            </button>
          </div>

          <button class="btn-primary" @click="addNewSchedule">
            <i class="fa fa-plus mr-2"></i>添加工作安排
          </button>
        </div>
      </div>

      <!-- 日历视图 -->
      <div v-if="timeRange === 'week'" class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
        <h4 class="text-lg font-semibold mb-6">本周工作安排</h4>
        
        <!-- 星期表头 -->
        <div class="grid grid-cols-7 gap-2 mb-4">
          <div v-for="day in weekDays" :key="day.key" class="text-center font-medium py-2">
            {{ day.label }}<br>
            <span class="text-sm text-gray-500">{{ day.date }}</span>
          </div>
        </div>
        
        <!-- 日程内容 -->
        <div class="grid grid-cols-7 gap-2 min-h-[300px]">
          <div 
            v-for="day in weekDays" 
            :key="day.key"
            class="border border-gray-200 rounded-md p-2 min-h-[300px] overflow-y-auto"
            :class="{ 'bg-gray-50': day.isToday }"
          >
            <div 
              v-for="schedule in getDaySchedules(day.date)"
              :key="schedule.id"
              class="bg-blue-50 border-l-4 border-primary rounded-md p-2 mb-2 cursor-pointer hover:shadow-sm"
              @click="editSchedule(schedule)"
            >
              <div class="font-medium text-sm">{{ schedule.title }}</div>
              <div class="text-xs text-gray-500">{{ schedule.time }}</div>
              <div class="text-xs mt-1 line-clamp-2">{{ schedule.description }}</div>
              <div class="flex justify-end mt-1">
                <span class="px-1 py-0.5 bg-primary/10 text-primary text-xs rounded">
                  {{ schedule.category }}
                </span>
              </div>
            </div>
            
            <div v-if="!getDaySchedules(day.date).length" class="h-full flex items-center justify-center">
              <span class="text-gray-400 text-sm">暂无安排</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 月视图 -->
      <div v-if="timeRange === 'month'" class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
        <h4 class="text-lg font-semibold mb-6">本月工作安排</h4>
        
        <!-- 月份控制 -->
        <div class="flex justify-between items-center mb-6">
          <button class="btn-outline" @click="prevMonth">
            <i class="fa fa-chevron-left mr-2"></i>上月
          </button>
          <h5 class="text-xl font-medium">{{ currentMonthText }}</h5>
          <button class="btn-outline" @click="nextMonth">
            下月<i class="fa fa-chevron-right ml-2"></i>
          </button>
        </div>
        
        <!-- 日历网格 -->
        <div class="grid grid-cols-7 gap-1 mb-2">
          <div class="text-center font-medium py-2">周日</div>
          <div class="text-center font-medium py-2">周一</div>
          <div class="text-center font-medium py-2">周二</div>
          <div class="text-center font-medium py-2">周三</div>
          <div class="text-center font-medium py-2">周四</div>
          <div class="text-center font-medium py-2">周五</div>
          <div class="text-center font-medium py-2">周六</div>
        </div>
        
        <div class="grid grid-cols-7 gap-1">
          <div 
            v-for="(date, index) in monthDates" 
            :key="index"
            class="border border-gray-200 rounded-md p-2 min-h-[100px]"
            :class="{ 
              'bg-gray-50': date.isToday,
              'bg-gray-100 text-gray-400': !date.isCurrentMonth
            }"
          >
            <div class="font-medium mb-1">{{ date.day }}</div>
            <div 
              v-for="schedule in getDateSchedules(date.fullDate)"
              :key="schedule.id"
              class="bg-blue-50 rounded-md p-1 mb-1 text-xs cursor-pointer hover:shadow-sm"
              @click="editSchedule(schedule)"
            >
              <div class="truncate">{{ schedule.title }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 自定义视图 -->
      <div v-if="timeRange === 'custom' && customStartDate && customEndDate" class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
        <h4 class="text-lg font-semibold mb-4">
          {{ customStartDate }} 至 {{ customEndDate }} 工作安排
        </h4>
        
        <div class="space-y-4">
          <div 
            v-for="schedule in filteredCustomSchedules"
            :key="schedule.id"
            class="border border-gray-200 rounded-md p-4 hover:shadow-sm"
          >
            <div class="flex justify-between items-start">
              <div>
                <div class="font-medium">{{ schedule.title }}</div>
                <div class="text-sm text-gray-500">{{ schedule.date }} {{ schedule.time }}</div>
              </div>
              <span class="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                {{ schedule.category }}
              </span>
            </div>
            <div class="mt-2 text-sm">{{ schedule.description }}</div>
            <div class="mt-3 flex justify-end gap-2">
              <button class="text-primary text-sm" @click="editSchedule(schedule)">
                <i class="fa fa-edit mr-1"></i>编辑
              </button>
              <button class="text-red-500 text-sm" @click="deleteSchedule(schedule.id)">
                <i class="fa fa-trash mr-1"></i>删除
              </button>
            </div>
          </div>
          
          <div v-if="!filteredCustomSchedules.length" class="text-center py-8">
            <i class="fa fa-calendar-o text-4xl text-gray-300 mb-4"></i>
            <p class="text-gray-500">此时间段暂无工作安排</p>
          </div>
        </div>
      </div>

      <!-- 日程编辑弹窗 -->
      <el-dialog
        v-model="scheduleDialogVisible"
        title="编辑工作安排"
        width="600px"
      >
        <form @submit.prevent="saveSchedule">
          <div class="space-y-4">
            <div>
              <label class="label-field">标题</label>
              <input
                v-model="currentSchedule.title"
                type="text"
                class="input-field"
                placeholder="例如：拍摄减脂餐教程视频"
                required
              />
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="label-field">日期</label>
                <el-date-picker
                  v-model="currentSchedule.date"
                  type="date"
                  class="w-full"
                  format="YYYY-MM-DD"
                  value-format="YYYY-MM-DD"
                  required
                />
              </div>
              <div>
                <label class="label-field">时间</label>
                <input
                  v-model="currentSchedule.time"
                  type="text"
                  class="input-field"
                  placeholder="例如：09:00-11:00 或 下午2点"
                />
              </div>
            </div>
            
            <div>
              <label class="label-field">内容类别</label>
              <select
                v-model="currentSchedule.category"
                class="input-field"
                required
              >
                <option value="">请选择类别</option>
                <option
                  v-for="category in scheduleCategories"
                  :key="category"
                  :value="category"
                >
                  {{ category }}
                </option>
              </select>
            </div>
            
            <div>
              <label class="label-field">详细描述</label>
              <textarea
                v-model="currentSchedule.description"
                class="input-field"
                rows="3"
                placeholder="详细描述需要完成的工作内容、准备事项等"
              ></textarea>
            </div>
            
            <div>
              <label class="label-field">优先级</label>
              <div class="flex gap-4 mt-2">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    v-model="currentSchedule.priority"
                    value="high"
                    class="w-4 h-4 text-red-500 focus:ring-red-500"
                  />
                  <span class="text-sm text-red-500">高优先级</span>
                </label>
                <label class="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    v-model="currentSchedule.priority"
                    value="medium"
                    class="w-4 h-4 text-yellow-500 focus:ring-yellow-500"
                    checked
                  />
                  <span class="text-sm text-yellow-500">中优先级</span>
                </label>
                <label class="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    v-model="currentSchedule.priority"
                    value="low"
                    class="w-4 h-4 text-green-500 focus:ring-green-500"
                  />
                  <span class="text-sm text-green-500">低优先级</span>
                </label>
              </div>
            </div>
          </div>
          
          <div class="mt-6 text-right">
            <button type="button" class="btn-outline mr-2" @click="scheduleDialogVisible = false">
              取消
            </button>
            <button type="submit" class="btn-primary">
              {{ isEditingSchedule ? '更新安排' : '添加安排' }}
            </button>
          </div>
        </form>
      </el-dialog>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { ElMessage, ElDatePicker, ElDialog } from 'element-plus'

// 时间范围
const timeRange = ref('week')

// 自定义日期范围
const customStartDate = ref('')
const customEndDate = ref('')

// 日程列表
const scheduleList = ref([])

// 日程类别
const scheduleCategories = ref([])

// 日程弹窗
const scheduleDialogVisible = ref(false)
const isEditingSchedule = ref(false)
const currentSchedule = ref({
  id: '',
  title: '',
  date: '',
  time: '',
  category: '',
  description: '',
  priority: 'medium'
})

// 本周日期
const weekDays = ref([])

// 月份数据
const currentMonth = ref(new Date().getMonth())
const currentYear = ref(new Date().getFullYear())
const monthDates = ref([])

// 获取当前月份文本
const currentMonthText = computed(() => {
  const months = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
  return `${currentYear.value}年${months[currentMonth.value]}`
})

// 筛选后的自定义日程
const filteredCustomSchedules = computed(() => {
  if (!customStartDate.value || !customEndDate.value) return []
  
  return scheduleList.value.filter(schedule => {
    return schedule.date >= customStartDate.value && schedule.date <= customEndDate.value
  }).sort((a, b) => {
    // 按日期和时间排序
    if (a.date !== b.date) {
      return a.date.localeCompare(b.date)
    }
    return a.time.localeCompare(b.time)
  })
})

// 设置时间范围
const setTimeRange = (range) => {
  timeRange.value = range
  
  // 初始化日期
  if (range === 'week') {
    generateWeekDays()
  } else if (range === 'month') {
    generateMonthDates()
  }
}

// 生成本周日期
const generateWeekDays = () => {
  const now = new Date()
  const today = now.getDay() // 0-6
  const days = []
  
  // 从周日开始
  for (let i = 0; i < 7; i++) {
    const date = new Date(now)
    date.setDate(now.getDate() - today + i)
    
    const fullDate = date.toISOString().split('T')[0]
    const day = date.getDate()
    
    days.push({
      key: `day-${i}`,
      label: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][i],
      date: fullDate,
      day,
      isToday: date.toDateString() === new Date().toDateString()
    })
  }
  
  weekDays.value = days
}

// 生成月份日期
const generateMonthDates = () => {
  const firstDay = new Date(currentYear.value, currentMonth.value, 1)
  const lastDay = new Date(currentYear.value, currentMonth.value + 1, 0)
  
  // 获取月初第一天是星期几
  const firstDayOfWeek = firstDay.getDay() // 0-6
  
  // 上个月的最后几天
  const prevMonthDays = []
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const date = new Date(currentYear.value, currentMonth.value, -i)
    prevMonthDays.push({
      day: date.getDate(),
      fullDate: date.toISOString().split('T')[0],
      isCurrentMonth: false,
      isToday: date.toDateString() === new Date().toDateString()
    })
  }
  
  // 本月的天数
  const currentMonthDays = []
  for (let i = 1; i <= lastDay.getDate(); i++) {
    const date = new Date(currentYear.value, currentMonth.value, i)
    currentMonthDays.push({
      day: i,
      fullDate: date.toISOString().split('T')[0],
      isCurrentMonth: true,
      isToday: date.toDateString() === new Date().toDateString()
    })
  }
  
  // 下个月的开头几天，补满6行
  const nextMonthDays = []
  const totalDays = prevMonthDays.length + currentMonthDays.length
  const needMore = 42 - totalDays // 6*7
  
  for (let i = 1; i <= needMore; i++) {
    const date = new Date(currentYear.value, currentMonth.value + 1, i)
    nextMonthDays.push({
      day: date.getDate(),
      fullDate: date.toISOString().split('T')[0],
      isCurrentMonth: false,
      isToday: date.toDateString() === new Date().toDateString()
    })
  }
  
  monthDates.value = [...prevMonthDays, ...currentMonthDays, ...nextMonthDays]
}

// 上一个月
const prevMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value -= 1
  } else {
    currentMonth.value -= 1
  }
  generateMonthDates()
}

// 下一个月
const nextMonth = () => {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value += 1
  } else {
    currentMonth.value += 1
  }
  generateMonthDates()
}

// 应用自定义日期范围
const applyCustomRange = () => {
  if (!customStartDate.value || !customEndDate.value) {
    ElMessage.error('请选择开始日期和结束日期')
    return
  }
  
  if (customStartDate.value > customEndDate.value) {
    ElMessage.error('开始日期不能晚于结束日期')
    return
  }
}

// 获取指定日期的日程
const getDaySchedules = (date) => {
  return scheduleList.value.filter(schedule => schedule.date === date)
}

// 获取指定日期的日程（兼容格式）
const getDateSchedules = (date) => {
  return scheduleList.value.filter(schedule => schedule.date === date)
}

// 添加新日程
const addNewSchedule = () => {
  // 初始化当前日程
  currentSchedule.value = {
    id: Date.now().toString(),
    title: '',
    date: new Date().toISOString().split('T')[0],
    time: '',
    category: scheduleCategories.value[0] || '',
    description: '',
    priority: 'medium'
  }
  
  isEditingSchedule.value = false
  scheduleDialogVisible.value = true
}

// 编辑日程
const editSchedule = (schedule) => {
  currentSchedule.value = { ...schedule }
  isEditingSchedule.value = true
  scheduleDialogVisible.value = true
}

// 保存日程
const saveSchedule = () => {
  if (!currentSchedule.value.title || !currentSchedule.value.date || !currentSchedule.value.category) {
    ElMessage.error('请填写标题、日期和类别')
    return
  }
  
  if (isEditingSchedule.value) {
    // 更新日程
    const index = scheduleList.value.findIndex(item => item.id === currentSchedule.value.id)
    if (index !== -1) {
      scheduleList.value[index] = { ...currentSchedule.value }
      ElMessage.success('工作安排更新成功！')
    }
  } else {
    // 添加新日程
    scheduleList.value.push({ ...currentSchedule.value })
    ElMessage.success('工作安排添加成功！')
  }
  
  // 保存到本地存储
  saveSchedulesToLocal()
  
  // 关闭弹窗
  scheduleDialogVisible.value = false
}

// 删除日程
const deleteSchedule = (id) => {
  const index = scheduleList.value.findIndex(item => item.id === id)
  if (index !== -1) {
    scheduleList.value.splice(index, 1)
    saveSchedulesToLocal()
    ElMessage.success('工作安排已删除！')
  }
}

// 保存日程到本地存储
const saveSchedulesToLocal = () => {
  localStorage.setItem('scheduleList', JSON.stringify(scheduleList.value))
}

// 加载日程列表
const loadSchedulesFromLocal = () => {
  const savedSchedules = localStorage.getItem('scheduleList')
  if (savedSchedules) {
    scheduleList.value = JSON.parse(savedSchedules)
  }
  
  // 加载类别
  const savedCategories = localStorage.getItem('categoryFrequencies')
  if (savedCategories) {
    const categories = JSON.parse(savedCategories)
    scheduleCategories.value = categories.map(item => item.category).filter(Boolean)
  }
}

// 初始化
onMounted(() => {
  loadSchedulesFromLocal()
  generateWeekDays()
  generateMonthDates()
})
</script>