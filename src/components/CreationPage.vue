<template>
  <section id="creation" class="page-content animate-fade-in">
    <div class="max-w-5xl mx-auto">
      <div class="mb-8">
        <h3 class="text-2xl font-bold mb-4">内容创作中心</h3>
        <p class="text-gray-600 mb-4">
          基于你的选题，完成内容创作的全流程
        </p>
        <div class="line-element w-24"></div>
      </div>

      <!-- 创作模式选择 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div
          class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 card-hover cursor-pointer"
          :class="{ 'border-primary bg-blue-50': creationMode === 'script' }"
          @click="setCreationMode('script')"
        >
          <div class="w-12 h-12 rounded-full bg-blue-100 text-primary flex items-center justify-center mb-4">
            <i class="fa fa-file-text-o text-xl"></i>
          </div>
          <h4 class="text-lg font-semibold mb-2">脚本创作</h4>
          <p class="text-gray-600 text-sm">
            编写视频脚本，设置镜头、台词、时长等详细信息
          </p>
        </div>
        
        <div
          class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 card-hover cursor-pointer"
          :class="{ 'border-primary bg-blue-50': creationMode === 'outline' }"
          @click="setCreationMode('outline')"
        >
          <div class="w-12 h-12 rounded-full bg-blue-100 text-primary flex items-center justify-center mb-4">
            <i class="fa fa-list-ul text-xl"></i>
          </div>
          <h4 class="text-lg font-semibold mb-2">大纲创作</h4>
          <p class="text-gray-600 text-sm">
            快速创建内容大纲，确定核心要点和结构框架
          </p>
        </div>
        
        <div
          class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 card-hover cursor-pointer"
          :class="{ 'border-primary bg-blue-50': creationMode === 'freestyle' }"
          @click="setCreationMode('freestyle')"
        >
          <div class="w-12 h-12 rounded-full bg-blue-100 text-primary flex items-center justify-center mb-4">
            <i class="fa fa-pencil-square-o text-xl"></i>
          </div>
          <h4 class="text-lg font-semibold mb-2">自由创作</h4>
          <p class="text-gray-600 text-sm">
            无格式限制的自由创作模式，随心记录创作灵感
          </p>
        </div>
      </div>

      <!-- 选题选择 -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
        <h4 class="text-lg font-semibold mb-4">选择创作选题</h4>
        
        <div class="mb-4">
          <select
            v-model="selectedIdeaId"
            class="input-field"
            @change="loadIdeaContent"
          >
            <option value="">请选择一个选题</option>
            <option
              v-for="idea in ideasList"
              :key="idea.id"
              :value="idea.id"
            >
              {{ idea.title }} ({{ getStatusText(idea.status) }})
            </option>
          </select>
        </div>
        
        <div v-if="selectedIdea" class="bg-gray-50 p-4 rounded-md">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-gray-500">选题标题</p>
              <p class="font-medium">{{ selectedIdea.title }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-500">内容类别</p>
              <p class="font-medium">{{ selectedIdea.category }}</p>
            </div>
            <div class="md:col-span-2">
              <p class="text-sm text-gray-500">选题描述</p>
              <p class="font-medium">{{ selectedIdea.description }}</p>
            </div>
            <div class="md:col-span-2">
              <p class="text-sm text-gray-500">关键词</p>
              <div class="flex flex-wrap gap-2 mt-1">
                <span
                  v-for="keyword in selectedIdea.keywords.split(',').filter(Boolean)"
                  :key="keyword"
                  class="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs"
                >
                  {{ keyword.trim() }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 脚本创作模式 -->
      <div v-if="creationMode === 'script'" class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
        <div class="flex justify-between items-center mb-6">
          <h4 class="text-lg font-semibold">视频脚本编辑</h4>
          <div>
            <button class="btn-outline mr-2" @click="generateScriptByAI">
              <i class="fa fa-robot mr-2"></i>AI生成脚本
            </button>
            <button class="btn-outline" @click="resetScript">
              <i class="fa fa-refresh mr-2"></i>重置
            </button>
          </div>
        </div>

        <!-- 脚本基本信息 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <label class="label-field">视频标题</label>
            <input
              v-model="scriptForm.title"
              type="text"
              class="input-field"
              placeholder="吸引人的视频标题"
            />
          </div>
          <div>
            <label class="label-field">视频时长 (秒)</label>
            <input
              v-model="scriptForm.duration"
              type="number"
              class="input-field"
              min="10"
              max="300"
            />
          </div>
          <div>
            <label class="label-field">视频类型</label>
            <select v-model="scriptForm.type" class="input-field">
              <option value="教程">教程</option>
              <option value="测评">测评</option>
              <option value="剧情">剧情</option>
              <option value="口播">口播</option>
              <option value="Vlog">Vlog</option>
              <option value="其他">其他</option>
            </select>
          </div>
        </div>

        <!-- 脚本内容 -->
        <div class="mb-6">
          <label class="label-field">脚本结构</label>
          <div class="border border-gray-200 rounded-md overflow-hidden">
            <!-- 脚本表头 -->
            <div class="grid grid-cols-12 bg-gray-50 p-2 font-medium text-sm">
              <div class="col-span-2">镜号</div>
              <div class="col-span-2">景别</div>
              <div class="col-span-2">时长</div>
              <div class="col-span-3">画面</div>
              <div class="col-span-3">台词/旁白</div>
            </div>

            <!-- 脚本行 -->
            <div
              v-for="(line, index) in scriptForm.lines"
              :key="index"
              class="grid grid-cols-12 border-t border-gray-200 p-2 items-center"
            >
              <div class="col-span-2">
                <input
                  v-model="line.no"
                  type="number"
                  class="input-field text-sm"
                />
              </div>
              <div class="col-span-2">
                <select v-model="line.scene" class="input-field text-sm">
                  <option value="全景">全景</option>
                  <option value="中景">中景</option>
                  <option value="近景">近景</option>
                  <option value="特写">特写</option>
                  <option value="俯拍">俯拍</option>
                  <option value="仰拍">仰拍</option>
                </select>
              </div>
              <div class="col-span-2">
                <input
                  v-model="line.time"
                  type="number"
                  class="input-field text-sm"
                  placeholder="秒"
                />
              </div>
              <div class="col-span-3">
                <input
                  v-model="line.sceneDesc"
                  type="text"
                  class="input-field text-sm"
                  placeholder="画面描述"
                />
              </div>
              <div class="col-span-2">
                <input
                  v-model="line.dialogue"
                  type="text"
                  class="input-field text-sm"
                  placeholder="台词/旁白"
                />
              </div>
              <div class="col-span-1 text-center">
                <button
                  class="text-red-500 p-1"
                  @click="removeScriptLine(index)"
                >
                  <i class="fa fa-trash"></i>
                </button>
              </div>
            </div>
          </div>

          <!-- 添加行按钮 -->
          <button
            class="btn-outline mt-4"
            @click="addScriptLine"
          >
            <i class="fa fa-plus mr-2"></i>添加镜头
          </button>
        </div>

        <!-- 备注信息 -->
        <div>
          <label class="label-field">拍摄备注</label>
          <textarea
            v-model="scriptForm.notes"
            class="input-field"
            rows="3"
            placeholder="拍摄时需要注意的事项、道具准备、场地要求等"
          ></textarea>
        </div>

        <!-- 保存按钮 -->
        <div class="mt-6">
          <button class="btn-primary" @click="saveScript">
            保存脚本
          </button>
        </div>
      </div>

      <!-- 大纲创作模式 -->
      <div v-if="creationMode === 'outline'" class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
        <div class="flex justify-between items-center mb-6">
          <h4 class="text-lg font-semibold">内容大纲编辑</h4>
          <button class="btn-outline" @click="generateOutlineByAI">
            <i class="fa fa-robot mr-2"></i>AI生成大纲
          </button>
        </div>

        <div class="mb-6">
          <label class="label-field">大纲标题</label>
          <input
            v-model="outlineForm.title"
            type="text"
            class="input-field"
            placeholder="内容大纲标题"
          />
        </div>

        <div class="mb-6">
          <label class="label-field">核心观点</label>
          <textarea
            v-model="outlineForm.corePoint"
            class="input-field"
            rows="2"
            placeholder="本次内容要表达的核心观点"
          ></textarea>
        </div>

        <!-- 大纲要点 -->
        <div class="mb-6">
          <label class="label-field">大纲要点</label>
          <div class="border border-gray-200 rounded-md overflow-hidden">
            <div
              v-for="(point, index) in outlineForm.points"
              :key="index"
              class="flex items-center p-3 border-t border-gray-200"
            >
              <input
                v-model="point.title"
                type="text"
                class="input-field flex-1 mr-2"
                placeholder="要点标题"
              />
              <textarea
                v-model="point.content"
                class="input-field flex-1 mr-2"
                rows="1"
                placeholder="要点内容简述"
              ></textarea>
              <button
                class="text-red-500 p-1"
                @click="removeOutlinePoint(index)"
              >
                <i class="fa fa-trash"></i>
              </button>
            </div>
          </div>

          <button
            class="btn-outline mt-4"
            @click="addOutlinePoint"
          >
            <i class="fa fa-plus mr-2"></i>添加要点
          </button>
        </div>

        <!-- 保存按钮 -->
        <div class="mt-6">
          <button class="btn-primary" @click="saveOutline">
            保存大纲
          </button>
        </div>
      </div>

      <!-- 自由创作模式 -->
      <div v-if="creationMode === 'freestyle'" class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
        <div class="flex justify-between items-center mb-6">
          <h4 class="text-lg font-semibold">自由创作</h4>
          <button class="btn-outline" @click="saveFreestyleContent">
            保存内容
          </button>
        </div>

        <textarea
          v-model="freestyleContent"
          class="input-field min-h-[300px]"
          placeholder="在这里自由记录你的创作想法、灵感、草稿等，格式不限..."
        ></textarea>
      </div>

      <!-- 完成创作按钮 -->
      <div class="text-center mb-8">
        <button
          class="btn-primary px-8 py-2 text-lg"
          @click="completeCreation"
          :disabled="!canCompleteCreation"
        >
          完成创作，标记为已完成
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'

// 创作模式
const creationMode = ref('script')

// 选题列表（从本地存储加载）
const ideasList = ref([])

// 选中的选题ID
const selectedIdeaId = ref('')

// 选中的选题详情
const selectedIdea = ref(null)

// 脚本表单
const scriptForm = ref({
  title: '',
  duration: 60,
  type: '教程',
  lines: [
    { no: 1, scene: '全景', time: 5, sceneDesc: '', dialogue: '' }
  ],
  notes: ''
})

// 大纲表单
const outlineForm = ref({
  title: '',
  corePoint: '',
  points: [
    { title: '', content: '' }
  ]
})

// 自由创作内容
const freestyleContent = ref('')

// 是否可以完成创作
const canCompleteCreation = computed(() => {
  if (!selectedIdeaId.value) return false
  
  if (creationMode.value === 'script') {
    return scriptForm.value.title && scriptForm.value.lines.some(line => line.sceneDesc && line.dialogue)
  } else if (creationMode.value === 'outline') {
    return outlineForm.value.title && outlineForm.value.corePoint && outlineForm.value.points.some(point => point.title)
  } else {
    return freestyleContent.value.trim().length > 0
  }
})

// 设置创作模式
const setCreationMode = (mode) => {
  creationMode.value = mode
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

// 加载选题内容
const loadIdeaContent = () => {
  if (!selectedIdeaId.value) {
    selectedIdea.value = null
    return
  }
  
  const idea = ideasList.value.find(item => item.id == selectedIdeaId.value)
  if (idea) {
    selectedIdea.value = { ...idea }
    
    // 更新选题状态为创作中
    if (idea.status !== 'in_progress') {
      idea.status = 'in_progress'
      saveIdeasToLocal()
    }
    
    // 初始化表单标题
    scriptForm.value.title = idea.title
    outlineForm.value.title = idea.title
    
    // 尝试加载已保存的创作内容
    loadSavedContent()
  }
}

// 加载已保存的创作内容
const loadSavedContent = () => {
  const savedContent = localStorage.getItem(`creation_${selectedIdeaId.value}_${creationMode.value}`)
  if (savedContent) {
    const content = JSON.parse(savedContent)
    
    if (creationMode.value === 'script') {
      scriptForm.value = { ...scriptForm.value, ...content }
    } else if (creationMode.value === 'outline') {
      outlineForm.value = { ...outlineForm.value, ...content }
    } else {
      freestyleContent.value = content
    }
    
    ElMessage.success('已加载上次保存的创作内容！')
  }
}

// 添加脚本行
const addScriptLine = () => {
  const lastLine = scriptForm.value.lines[scriptForm.value.lines.length - 1]
  scriptForm.value.lines.push({
    no: lastLine.no + 1,
    scene: '中景',
    time: 5,
    sceneDesc: '',
    dialogue: ''
  })
}

// 删除脚本行
const removeScriptLine = (index) => {
  if (scriptForm.value.lines.length <= 1) {
    ElMessage.warning('至少保留一个镜头')
    return
  }
  scriptForm.value.lines.splice(index, 1)
  
  // 重新编号
  scriptForm.value.lines.forEach((line, i) => {
    line.no = i + 1
  })
}

// 添加大纲要点
const addOutlinePoint = () => {
  outlineForm.value.points.push({ title: '', content: '' })
}

// 删除大纲要点
const removeOutlinePoint = (index) => {
  if (outlineForm.value.points.length <= 1) {
    ElMessage.warning('至少保留一个要点')
    return
  }
  outlineForm.value.points.splice(index, 1)
}

// AI生成脚本
const generateScriptByAI = () => {
  if (!selectedIdea) {
    ElMessage.error('请先选择一个选题')
    return
  }
  
  ElMessage.info('AI正在生成脚本，请稍候...')
  
  // 模拟AI生成延迟
  setTimeout(() => {
    scriptForm.value.lines = [
      { no: 1, scene: '全景', time: 3, sceneDesc: '开场镜头，展示主题', dialogue: '大家好，今天给大家分享一个实用的技巧' },
      { no: 2, scene: '近景', time: 5, sceneDesc: '展示材料/工具', dialogue: '首先，我们需要准备这些材料' },
      { no: 3, scene: '特写', time: 10, sceneDesc: '演示步骤1', dialogue: '第一步，我们要这样做...' },
      { no: 4, scene: '特写', time: 10, sceneDesc: '演示步骤2', dialogue: '接下来，我们继续...' },
      { no: 5, scene: '中景', time: 5, sceneDesc: '展示成果', dialogue: '看，是不是很简单？' },
      { no: 6, scene: '全景', time: 2, sceneDesc: '结尾镜头', dialogue: '感谢观看，记得点赞关注哦！' }
    ]
    scriptForm.value.duration = 35
    
    ElMessage.success('AI脚本生成完成！')
  }, 2000)
}

// AI生成大纲
const generateOutlineByAI = () => {
  if (!selectedIdea) {
    ElMessage.error('请先选择一个选题')
    return
  }
  
  ElMessage.info('AI正在生成大纲，请稍候...')
  
  // 模拟AI生成延迟
  setTimeout(() => {
    outlineForm.value.corePoint = `详细讲解${selectedIdea.value.title}的核心要点和实操方法`
    outlineForm.value.points = [
      { title: '引言', content: '介绍主题背景和重要性' },
      { title: '核心概念', content: '解释关键概念和基本原理' },
      { title: '实操步骤', content: '分步骤演示具体操作方法' },
      { title: '常见问题', content: '解答常见疑问和注意事项' },
      { title: '总结', content: '总结要点，鼓励实践' }
    ]
    
    ElMessage.success('AI大纲生成完成！')
  }, 2000)
}

// 重置脚本
const resetScript = () => {
  scriptForm.value = {
    title: selectedIdea?.title || '',
    duration: 60,
    type: '教程',
    lines: [
      { no: 1, scene: '全景', time: 5, sceneDesc: '', dialogue: '' }
    ],
    notes: ''
  }
}

// 保存脚本
const saveScript = () => {
  if (!selectedIdeaId.value) {
    ElMessage.error('请先选择一个选题')
    return
  }
  
  localStorage.setItem(`creation_${selectedIdeaId.value}_script`, JSON.stringify(scriptForm.value))
  ElMessage.success('脚本保存成功！')
}

// 保存大纲
const saveOutline = () => {
  if (!selectedIdeaId.value) {
    ElMessage.error('请先选择一个选题')
    return
  }
  
  localStorage.setItem(`creation_${selectedIdeaId.value}_outline`, JSON.stringify(outlineForm.value))
  ElMessage.success('大纲保存成功！')
}

// 保存自由创作内容
const saveFreestyleContent = () => {
  if (!selectedIdeaId.value) {
    ElMessage.error('请先选择一个选题')
    return
  }
  
  localStorage.setItem(`creation_${selectedIdeaId.value}_freestyle`, JSON.stringify(freestyleContent.value))
  ElMessage.success('创作内容保存成功！')
}

// 完成创作
const completeCreation = () => {
  if (!selectedIdeaId.value) {
    ElMessage.error('请先选择一个选题')
    return
  }
  
  // 保存当前创作内容
  if (creationMode.value === 'script') {
    saveScript()
  } else if (creationMode.value === 'outline') {
    saveOutline()
  } else {
    saveFreestyleContent()
  }
  
  // 更新选题状态为已完成
  const ideaIndex = ideasList.value.findIndex(item => item.id == selectedIdeaId.value)
  if (ideaIndex !== -1) {
    ideasList.value[ideaIndex].status = 'completed'
    saveIdeasToLocal()
    
    ElMessage.success('创作完成！选题已标记为已完成状态')
    
    // 可以在这里添加跳转逻辑
    // $emit('navigateTo', 'ideas')
  }
}

// 保存选题到本地存储
const saveIdeasToLocal = () => {
  localStorage.setItem('ideasList', JSON.stringify(ideasList.value))
}

// 加载选题列表
const loadIdeasFromLocal = () => {
  const savedIdeas = localStorage.getItem('ideasList')
  if (savedIdeas) {
    ideasList.value = JSON.parse(savedIdeas)
  }
}

// 监听创作模式变化
watch(creationMode, () => {
  if (selectedIdeaId.value) {
    loadSavedContent()
  }
})

// 初始化
loadIdeasFromLocal()
</script>