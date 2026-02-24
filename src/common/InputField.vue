<template>
  <div class="input-container" :class="{ 'is-disabled': disabled, 'has-error': error }">
    <!-- 标签 -->
    <label v-if="label" class="input-label" :for="id">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    
    <!-- 输入框容器 -->
    <div class="input-wrapper" :class="{ 'has-prefix': prefixIcon, 'has-suffix': suffixIcon || showPassword || clearable }">
      <!-- 前置图标 -->
      <i v-if="prefixIcon" class="fa input-prefix" :class="prefixIcon"></i>
      
      <!-- 输入框/文本域 -->
      <input
        v-if="type !== 'textarea'"
        ref="inputRef"
        :id="id"
        :type="showPassword ? (passwordVisible ? 'text' : 'password') : type"
        class="custom-input"
        :class="sizeClass"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :maxlength="maxlength"
        :minlength="minlength"
        :step="step"
        :min="min"
        :max="max"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
        @change="handleChange"
        @keydown.enter="handleEnter"
      />
      
      <textarea
        v-else
        ref="inputRef"
        :id="id"
        class="custom-input input-textarea"
        :class="sizeClass"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :rows="rows"
        :cols="cols"
        :maxlength="maxlength"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
        @change="handleChange"
      ></textarea>
      
      <!-- 后置内容 -->
      <div class="input-suffix">
        <!-- 密码切换 -->
        <i
          v-if="showPassword"
          class="fa input-suffix-icon"
          :class="passwordVisible ? 'fa-eye-slash' : 'fa-eye'"
          @click="togglePassword"
        ></i>
        
        <!-- 清除按钮 -->
        <i
          v-if="clearable && modelValue && !disabled && !readonly"
          class="fa fa-times-circle input-suffix-icon"
          @click="handleClear"
        ></i>
        
        <!-- 后置图标 -->
        <i v-if="suffixIcon && !showPassword && !clearable" class="fa input-suffix-icon" :class="suffixIcon"></i>
      </div>
    </div>
    
    <!-- 字数统计 -->
    <div v-if="showWordLimit && maxlength" class="word-count">
      {{ (modelValue || '').length }} / {{ maxlength }}
    </div>
    
    <!-- 错误提示 -->
    <div v-if="error" class="error-message">{{ error }}</div>
    
    <!-- 帮助文本 -->
    <div v-if="helpText && !error" class="help-text">{{ helpText }}</div>
  </div>
</template>

<script setup>
import { defineProps, emit, ref, watch } from 'vue'

const props = defineProps({
  // 绑定值
  modelValue: {
    type: [String, Number],
    default: ''
  },
  // 输入框类型
  type: {
    type: String,
    default: 'text',
    validator: (val) => ['text', 'password', 'number', 'email', 'tel', 'url', 'textarea'].includes(val)
  },
  // 标签
  label: {
    type: String,
    default: ''
  },
  // 占位符
  placeholder: {
    type: String,
    default: ''
  },
  // 是否禁用
  disabled: {
    type: Boolean,
    default: false
  },
  // 是否只读
  readonly: {
    type: Boolean,
    default: false
  },
  // 是否必填
  required: {
    type: Boolean,
    default: false
  },
  // 尺寸
  size: {
    type: String,
    default: 'default',
    validator: (val) => ['small', 'default', 'large'].includes(val)
  },
  // 最大长度
  maxlength: {
    type: Number
  },
  // 最小长度
  minlength: {
    type: Number
  },
  // 步长（数字类型）
  step: {
    type: Number
  },
  // 最小值（数字类型）
  min: {
    type: Number
  },
  // 最大值（数字类型）
  min: {
    type: Number
  },
  // 文本域行数
  rows: {
    type: Number,
    default: 3
  },
  // 文本域列数
  cols: {
    type: Number,
    default: 20
  },
  // 是否显示密码切换
  showPassword: {
    type: Boolean,
    default: false
  },
  // 是否显示清除按钮
  clearable: {
    type: Boolean,
    default: false
  },
  // 是否显示字数统计
  showWordLimit: {
    type: Boolean,
    default: false
  },
  // 前置图标
  prefixIcon: {
    type: String,
    default: ''
  },
  // 后置图标
  suffixIcon: {
    type: String,
    default: ''
  },
  // 错误提示
  error: {
    type: String,
    default: ''
  },
  // 帮助文本
  helpText: {
    type: String,
    default: ''
  },
  // 唯一标识
  id: {
    type: String,
    default: ''
  }
})

const emit = emit(
  'update:modelValue', 
  'focus', 
  'blur', 
  'change', 
  'clear', 
  'input', 
  'enter'
)

// 密码可见性
const passwordVisible = ref(false)

// 输入框引用
const inputRef = ref(null)

// 切换密码可见性
const togglePassword = () => {
  passwordVisible.value = !passwordVisible.value
}

// 处理输入
const handleInput = (e) => {
  const value = e.target.value
  emit('update:modelValue', value)
  emit('input', value)
}

// 处理焦点
const handleFocus = (e) => {
  emit('focus', e)
}

// 处理失焦
const handleBlur = (e) => {
  emit('blur', e)
}

// 处理change事件
const handleChange = (e) => {
  emit('change', e.target.value)
}

// 处理清除
const handleClear = () => {
  emit('update:modelValue', '')
  emit('clear')
}

// 处理回车
const handleEnter = (e) => {
  emit('enter', e)
}

// 计算尺寸样式类
const sizeClass = ref('')
const updateSizeClass = () => {
  const sizeMap = {
    small: 'input-sm',
    default: 'input-md',
    large: 'input-lg'
  }
  sizeClass.value = sizeMap[props.size]
}

// 监听尺寸变化
watch(() => props.size, updateSizeClass, { immediate: true })

// 初始化
watch(() => props.type, () => {
  if (props.type === 'password') {
    passwordVisible.value = false
  }
}, { immediate: true })
</script>

<style scoped>
.input-container {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  width: 100%;
}

/* 标签样式 */
.input-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

/* 输入框容器 */
.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

/* 输入框样式 */
.custom-input {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 1rem;
  transition: all 0.2s ease;
  outline: none;
}

/* 文本域样式 */
.input-textarea {
  resize: vertical;
  min-height: 80px;
  line-height: 1.5;
}

/* 尺寸样式 */
.input-sm {
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
}

.input-md {
  padding: 0.5rem 0.75rem;
  font-size: 1rem;
}

.input-lg {
  padding: 0.75rem 1rem;
  font-size: 1.125rem;
}

/* 前置图标 */
.has-prefix .custom-input {
  padding-left: 2rem;
}

.input-prefix {
  position: absolute;
  left: 0.75rem;
  color: #9ca3af;
  z-index: 1;
}

/* 后置内容 */
.has-suffix .custom-input {
  padding-right: 2rem;
}

.input-suffix {
  position: absolute;
  right: 0.75rem;
  display: flex;
  align-items: center;
  z-index: 1;
}

.input-suffix-icon {
  color: #9ca3af;
  cursor: pointer;
  transition: color 0.2s;
}

.input-suffix-icon:hover {
  color: #6b7280;
}

/* 焦点状态 */
.custom-input:focus {
  border-color: #3B82F6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* 禁用状态 */
.is-disabled .custom-input {
  background-color: #f9fafb;
  opacity: 0.7;
  cursor: not-allowed;
}

/* 错误状态 */
.has-error .custom-input {
  border-color: #ef4444;
}

.has-error .custom-input:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

/* 字数统计 */
.word-count {
  font-size: 0.75rem;
  color: #9ca3af;
  text-align: right;
}

/* 错误提示 */
.error-message {
  font-size: 0.75rem;
  color: #ef4444;
}

/* 帮助文本 */
.help-text {
  font-size: 0.75rem;
  color: #9ca3af;
}
</style>