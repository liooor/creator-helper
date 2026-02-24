<template>
  <section id="ideas" class="page-content animate-fade-in">
    <div class="max-w-5xl mx-auto">
      <div class="mb-8">
        <h3 class="text-2xl font-bold mb-4">创作者选题库</h3>
        <p class="text-gray-600 mb-4">
          收集和管理你的创作灵感，让内容创作不再卡壳
        </p>
        <div class="line-element w-24"></div>
      </div>

      <!-- 搜索与筛选 -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-4 mb-6">
        <div class="flex flex-col md:flex-row gap-4">
          <div class="flex-1">
            <input
              v-model="searchKeyword"
              type="text"
              class="input-field"
              placeholder="搜索选题关键词..."
              @input="filterIdeas"
            />
          </div>
          <div class="w-full md:w-48">
            <select
              v-model="filterStatus"
              class="input-field"
              @change="filterIdeas"
            >
              <option value="">全部状态</option>
              <option value="pending">待创作</option>
              <option value="in_progress">创作中</option>
              <option value="completed">已完成</option>
              <option value="abandoned">已废弃</option>
            </select>
          </div>
          <div class="w-full md:w-48">
            <select
              v-model="filterCategory"
              class="input-field"
              @change="filterIdeas"
            >
              <option value="">全部类别</option>
              <option
                v-for="category in allCategories"
                :key="category"
                :value="category"
              >
                {{ category }}
              </option>
            </select>
          </div>
        </div>
      </div>

      <!-- 新增选题表单 -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
        <h4 class="text-lg font-semibold mb-4">添加新选题</h4>
        <form @submit.prevent="addNewIdea">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="label-field">选题标题</label>
              <input
                v-model="newIdea.title"
                type="text"
                class="input-field"
                placeholder="例如：3步做好减脂早餐，简单又好吃"
                required
              />
            </div>
            <div>
              <label class="label-field">内容类别</label>
              <select
                v-model="newIdea.category"
                class="input-field"
                required
              >
                <option value="">请选择类别</option>
                <option
                  v-for="category in allCategories"
                  :key="category"
                  :value="category"
                >
                  {{ category }}
                </option>
              </select>
            </div>
            <div class="md:col-span-2">
              <label class="label-field">选题描述</label>
              <textarea
                v-model="newIdea.description"
                class="input-field"
                rows="3"
                placeholder="详细描述这个选题的内容方向、亮点、呈现方式等"
              ></textarea>
            </div>
            <div class="md:col-span-2">
              <label class="label-field">关键词 (用逗号分隔)</label>
              <input
                v-model="newIdea.keywords"
                type="text"
                class="input-field"
                placeholder="例如：减脂餐,早餐,简单,健康"
              />
            </div>
          </div>
          <div class="mt-6">
            <button type="submit" class="btn-primary">
              添加到选题库
            </button>
          </div>
        </form>
      </div>

      <!-- 选题列表 -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-100 mb-8">
        <!-- 列表表头 -->
        <div class="grid grid-cols-12 p-4 border-b border-gray-200 font-medium">
          <div class="col-span-6">选题标题</div>
          <div class="col-span-2">类别</div>
          <div class="col-span-2">状态</div>
          <div class="col-span-2 text-right">操作</div>
        </div>

        <!-- 列表内容 -->
        <div v-if="filteredIdeas.length">
          <div
            v-for="(idea, index) in filteredIdeas"
            :key="index"
            class="grid grid-cols-12 p-4 border-b border-gray-100 items-center hover:bg-gray-50"
          >
            <div class="col-span-6">
              <div class="font-medium">{{ idea.title }}</div>
              <div class="text-sm text-gray-500 line-clamp-1 mt-1">
                {{ idea.description }}
              </div>
            </div>
            <div class="col-span-2">
              <span class="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs">
                {{ idea.category }}
              </span>
            </div>
            <div class="col-span-2">
              <span
                class="px-2 py-1 rounded text-xs"
                :class="getStatusClass(idea.status)"
              >
                {{ getStatusText(idea.status) }}
              </span>
            </div>
            <div class="col-span-2 text-right">
              <button
                class="text-primary text-sm mr-2"
                @click="editIdea(index)"
              >
                <i class="fa fa-edit mr-1"></i>编辑
              </button>
              <button
                class="text-red-500 text-sm"
                @click="deleteIdea(index)"
              >
                <i class="fa fa-trash mr-1"></i>删除
              </button>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <div v-else class="p-12 text-center">
          <i class="fa fa-lightbulb-o text-4xl text-gray-300 mb-4"></i>
          <p class="text-gray-500">
            {{ searchKeyword || filterStatus || filterCategory ? '未找到匹配的选题' : '暂无选题，开始添加你的第一个创作灵感吧' }}
          </p>
          <button
            v-if="searchKeyword || filterStatus || filterCategory"
            class="btn-outline mt-4"
            @click="resetFilters"
          >
            重置筛选条件
          </button>
        </div>

        <!-- 分页 -->
        <div v-if="filteredIdeas.length" class="p-4 flex justify-center">
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[5, 10, 20]"
            :total="filteredIdeas.length"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </div>
      </div>

      <!-- 批量操作 -->
      <div class="flex justify-between items-center">
        <div>
          <button
            class="btn-outline mr-4"
            @click="batchExport"
            :disabled="!filteredIdeas.length"
          >
            <i class="fa fa-download mr-2"></i>导出选题库
          </button>
          <button
            class="btn-outline"
            @click="clearCompletedIdeas"
            :disabled="!hasCompletedIdeas"
          >
            <i class="fa fa-trash mr-2"></i>清理已完成选题
          </button>
        </div>
        <button
          class="btn-primary"
          @click="$emit('navigateTo', 'creation')"
          :disabled="!ideasList.length"
        >
          开始创作内容
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { ElMessage, ElPagination } from 'element-plus'

// 所有内容类别（从定位页面获取）
const allCategories = ref([])

// 选题列表
const ideasList = ref([])

// 筛选条件
const searchKeyword = ref('')
const filterStatus = ref('')
const filterCategory = ref('')

// 分页控制
const currentPage = ref(1)
const pageSize = ref(10)

// 新选题表单
const newIdea = ref({
  title: '',
  category: '',
  description: '',
  keywords: '',
  status: 'pending',
  createTime: new Date().toISOString()
})

// 编辑状态
const isEditing = ref(false)
const editIndex = ref(-1)

// 筛选后的选题列表
const filteredIdeas = ref([])

// 是否有已完成选题
const hasCompletedIdeas = computed(() => {
  return ideasList.value.some(idea => idea.status === 'completed')
})

// 获取状态对应的样式类
const getStatusClass = (status) => {
  const statusMap = {
    pending: 'bg-yellow-50 text-yellow-600',
    in_progress: 'bg-blue-50 text-blue-600',
    completed: 'bg-green-50 text-green-600',
    abandoned: 'bg-gray-50 text-gray-600'
  }
  return statusMap[status] || 'bg-gray-50 text-gray-600'
}

// 获取状态文本
const getStatusText = (status) => {
  const statusMap = {
    pending: '待创作',
    in_progress: '创作中',
    completed: '已完成',
    abandoned: '已废弃'
  }
  return statusMap[status] || '未知'
}

// 筛选选题
const filterIdeas = () => {
  let result = [...ideasList.value]
  
  // 关键词筛选
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(idea => 
      idea.title.toLowerCase().includes(keyword) || 
      idea.description.toLowerCase().includes(keyword) ||
      idea.keywords.toLowerCase().includes(keyword)
    )
  }
  
  // 状态筛选
  if (filterStatus.value) {
    result = result.filter(idea => idea.status === filterStatus.value)
  }
  
  // 类别筛选
  if (filterCategory.value) {
    result = result.filter(idea => idea.category === filterCategory.value)
  }
  
  filteredIdeas.value = result
  currentPage.value = 1 // 重置页码
}

// 重置筛选条件
const resetFilters = () => {
  searchKeyword.value = ''
  filterStatus.value = ''
  filterCategory.value = ''
  filterIdeas()
}

// 添加新选题
const addNewIdea = () => {
  if (!newIdea.value.title || !newIdea.value.category) {
    ElMessage.error('请填写选题标题和类别')
    return
  }
  
  if (isEditing.value) {
    // 编辑选题
    ideasList.value[editIndex.value] = {
      ...ideasList.value[editIndex.value],
      ...newIdea.value
    }
    ElMessage.success('选题编辑成功！')
    isEditing.value = false
    editIndex.value = -1
  } else {
    // 新增选题
    ideasList.value.unshift({
      ...newIdea.value,
      id: Date.now(),
      createTime: new Date().toISOString()
    })
    ElMessage.success('选题添加成功！')
  }
  
  // 重置表单
  newIdea.value = {
    title: '',
    category: '',
    description: '',
    keywords: '',
    status: 'pending',
    createTime: new Date().toISOString()
  }
  
  // 保存到本地存储
  saveIdeasToLocal()
  
  // 更新筛选列表
  filterIdeas()
}

// 编辑选题
const editIdea = (index) => {
  const idea = filteredIdeas.value[index]
  const originalIndex = ideasList.value.findIndex(item => item.id === idea.id)
  
  if (originalIndex !== -1) {
    newIdea.value = { ...idea }
    isEditing.value = true
    editIndex.value = originalIndex
    
    // 滚动到表单顶部
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

// 删除选题
const deleteIdea = (index) => {
  const idea = filteredIdeas.value[index]
  const originalIndex = ideasList.value.findIndex(item => item.id === idea.id)
  
  if (originalIndex !== -1) {
    ideasList.value.splice(originalIndex, 1)
    ElMessage.success('选题已删除！')
    
    // 保存到本地存储
    saveIdeasToLocal()
    
    // 更新筛选列表
    filterIdeas()
  }
}

// 批量导出选题
const batchExport = () => {
  const exportData = JSON.stringify(filteredIdeas.value, null, 2)
  const blob = new Blob([exportData], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  
  const a = document.createElement('a')
  a.href = url
  a.download = `选题库_${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  
  URL.revokeObjectURL(url)
  ElMessage.success('选题库导出成功！')
}

// 清理已完成选题
const clearCompletedIdeas = () => {
  ideasList.value = ideasList.value.filter(idea => idea.status !== 'completed')
  ElMessage.success('已清理所有已完成选题！')
  
  // 保存到本地存储
  saveIdeasToLocal()
  
  // 更新筛选列表
  filterIdeas()
}

// 处理分页大小变化
const handleSizeChange = (val) => {
  pageSize.value = val
}

// 处理当前页变化
const handleCurrentChange = (val) => {
  currentPage.value = val
}

// 保存选题到本地存储
const saveIdeasToLocal = () => {
  localStorage.setItem('ideasList', JSON.stringify(ideasList.value))
}

// 从本地存储加载选题
const loadIdeasFromLocal = () => {
  const savedIdeas = localStorage.getItem('ideasList')
  if (savedIdeas) {
    ideasList.value = JSON.parse(savedIdeas)
  }
  
  // 获取定位页面的类别
  const savedCategories = localStorage.getItem('categoryFrequencies')
  if (savedCategories) {
    const categories = JSON.parse(savedCategories)
    allCategories.value = categories.map(item => item.category).filter(Boolean)
  }
  
  // 初始化筛选
  filterIdeas()
}

// 监听选题列表变化，自动筛选
watch(ideasList, filterIdeas, { deep: true })

// 初始化数据
loadIdeasFromLocal()
</script>