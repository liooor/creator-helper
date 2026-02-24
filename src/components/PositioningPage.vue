<template>
  <section id="positioning" class="page-content animate-fade-in">
    <div class="max-w-4xl mx-auto">
      <div class="mb-8">
        <h3 class="text-2xl font-bold mb-4">创作者核心定位</h3>
        <p class="text-gray-600 mb-4">
          清晰的定位能让你的内容更有辨识度，帮助你吸引精准的目标受众
        </p>
        <div class="line-element w-24"></div>
      </div>

      <!-- 核心定位表单 -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
        <form @submit.prevent="submitPositioning">
          <div class="space-y-6">
            <!-- 创作者名称 -->
            <div>
              <label class="label-field">创作者名称</label>
              <input
                v-model="positioningForm.name"
                type="text"
                class="input-field"
                placeholder="例如：美食探索家、职场干货君"
                required
              />
            </div>

            <!-- 核心领域 -->
            <div>
              <label class="label-field">核心领域</label>
              <select
                v-model="positioningForm.field"
                class="input-field"
                required
              >
                <option value="">请选择核心领域</option>
                <option value="美食">美食</option>
                <option value="职场">职场</option>
                <option value="教育">教育</option>
                <option value="科技">科技</option>
                <option value="娱乐">娱乐</option>
                <option value="美妆">美妆</option>
                <option value="健身">健身</option>
                <option value="旅行">旅行</option>
                <option value="其他">其他</option>
              </select>
            </div>

            <!-- 细分方向 -->
            <div>
              <label class="label-field">细分方向</label>
              <input
                v-model="positioningForm.subField"
                type="text"
                class="input-field"
                placeholder="例如：减脂餐制作、职场沟通技巧"
                required
              />
            </div>

            <!-- 目标受众 -->
            <div>
              <label class="label-field">目标受众</label>
              <textarea
                v-model="positioningForm.audience"
                class="input-field"
                rows="3"
                placeholder="例如：25-35岁职场女性、新手爸妈、大学生"
                required
              ></textarea>
            </div>

            <!-- 内容风格 -->
            <div>
              <label class="label-field">内容风格</label>
              <div class="flex flex-wrap gap-2 mt-2">
                <label
                  v-for="style in styleOptions"
                  :key="style.value"
                  class="inline-flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    v-model="positioningForm.styles"
                    :value="style.value"
                    class="w-4 h-4 text-primary focus:ring-primary"
                  />
                  <span class="text-sm">{{ style.label }}</span>
                </label>
              </div>
            </div>

            <!-- 差异化卖点 -->
            <div>
              <label class="label-field">差异化卖点 (USP)</label>
              <textarea
                v-model="positioningForm.usp"
                class="input-field"
                rows="3"
                placeholder="你的内容与其他创作者的核心区别是什么？例如：更接地气的讲解、专业的数据分析、独家的行业内幕"
                required
              ></textarea>
            </div>

            <!-- AI分析按钮 -->
            <div class="pt-2">
              <button
                type="button"
                class="btn-outline mr-4"
                @click="analyzeByAI"
                :disabled="isAnalyzing"
              >
                <i class="fa fa-robot mr-2"></i>
                {{ isAnalyzing ? 'AI分析中...' : 'AI辅助分析' }}
              </button>
              <span class="text-sm text-gray-500">
                AI将根据你的输入，生成优化建议
              </span>
            </div>
          </div>

          <!-- 提交按钮 -->
          <div class="mt-8">
            <button type="submit" class="btn-primary">
              保存定位设置
            </button>
          </div>
        </form>
      </div>

      <!-- 内容类别与更新频率 -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <h4 class="text-lg font-semibold mb-4">内容类别与更新频率</h4>
        
        <!-- 类别频率列表 -->
        <div class="space-y-4 mb-6">
          <div
            v-for="(item, index) in categoryFrequencies"
            :key="index"
            class="flex items-center gap-4"
          >
            <input
              v-model="item.category"
              type="text"
              class="input-field flex-1"
              placeholder="内容类别（例如：教程、测评、日常）"
            />
            <select
              v-model="item.frequency"
              class="input-field w-40"
            >
              <option value="每日">每日</option>
              <option value="每周2-3次">每周2-3次</option>
              <option value="每周1次">每周1次</option>
              <option value="每两周1次">每两周1次</option>
              <option value="每月2次">每月2次</option>
              <option value="每月1次">每月1次</option>
            </select>
            <button
              class="btn-outline text-red-500 px-2"
              @click="removeCategory(index)"
            >
              <i class="fa fa-trash"></i>
            </button>
          </div>
        </div>

        <!-- 添加按钮 -->
        <button
          class="btn-outline"
          @click="addCategory"
        >
          <i class="fa fa-plus mr-2"></i>
          添加内容类别
        </button>

        <!-- 保存按钮 -->
        <div class="mt-6">
          <button
            class="btn-primary"
            @click="saveCategoryFrequencies"
          >
            保存类别与频率设置
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

// 核心定位表单数据
const positioningForm = ref({
  name: '',
  field: '',
  subField: '',
  audience: '',
  styles: [],
  usp: ''
})

// AI分析状态
const isAnalyzing = ref(false)

// 内容类别与频率列表
const categoryFrequencies = ref([
  { category: '', frequency: '每周2-3次' }
])

// 内容风格选项
const styleOptions = ref([
  { label: '轻松幽默', value: 'humorous' },
  { label: '专业严谨', value: 'professional' },
  { label: '温暖治愈', value: 'warm' },
  { label: '干货满满', value: 'practical' },
  { label: '情感共鸣', value: 'emotional' },
  { label: '悬疑反转', value: 'twist' },
  { label: '沉浸式体验', value: 'immersive' }
])

// 提交核心定位
const submitPositioning = () => {
  // 简单验证
  if (!positioningForm.value.name || !positioningForm.value.field) {
    ElMessage.error('请填写创作者名称和核心领域')
    return
  }
  
  // 模拟保存逻辑
  localStorage.setItem('creatorPositioning', JSON.stringify(positioningForm.value))
  ElMessage.success('核心定位保存成功！')
  
  // 可以在这里添加跳转到选题库的逻辑
  // router.push('/ideas')
}

// AI辅助分析
const analyzeByAI = () => {
  if (!positioningForm.value.name || !positioningForm.value.field) {
    ElMessage.error('请先填写创作者名称和核心领域')
    return
  }
  
  isAnalyzing.value = true
  
  // 模拟AI分析延迟
  setTimeout(() => {
    // 模拟AI生成的建议
    if (!positioningForm.value.subField) {
      positioningForm.value.subField = `${positioningForm.value.field}新手入门教程`
    }
    if (!positioningForm.value.audience) {
      positioningForm.value.audience = `18-35岁关注${positioningForm.value.field}的人群`
    }
    if (!positioningForm.value.usp) {
      positioningForm.value.usp = `以通俗易懂的方式讲解${positioningForm.value.field}知识，让新手也能快速上手`
    }
    if (positioningForm.value.styles.length === 0) {
      positioningForm.value.styles = ['practical', 'humorous']
    }
    
    isAnalyzing.value = false
    ElMessage.success('AI分析完成，已为你生成优化建议！')
  }, 1500)
}

// 添加内容类别
const addCategory = () => {
  categoryFrequencies.value.push({
    category: '',
    frequency: '每周2-3次'
  })
}

// 删除内容类别
const removeCategory = (index) => {
  if (categoryFrequencies.value.length <= 1) {
    ElMessage.warning('至少保留一个内容类别')
    return
  }
  categoryFrequencies.value.splice(index, 1)
}

// 保存类别与频率设置
const saveCategoryFrequencies = () => {
  // 验证至少有一个类别填写
  const hasValidCategory = categoryFrequencies.value.some(item => item.category.trim())
  if (!hasValidCategory) {
    ElMessage.error('请至少填写一个内容类别')
    return
  }
  
  // 模拟保存
  localStorage.setItem('categoryFrequencies', JSON.stringify(categoryFrequencies.value))
  ElMessage.success('内容类别与频率设置保存成功！')
}

// 页面加载时读取本地存储
const initData = () => {
  const savedPositioning = localStorage.getItem('creatorPositioning')
  if (savedPositioning) {
    positioningForm.value = JSON.parse(savedPositioning)
  }
  
  const savedCategories = localStorage.getItem('categoryFrequencies')
  if (savedCategories) {
    categoryFrequencies.value = JSON.parse(savedCategories)
  }
}

// 初始化数据
initData()
</script>