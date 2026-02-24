<template>
  <button
    class="custom-button"
    :class="[
      typeClass,
      sizeClass,
      {
        'is-disabled': disabled,
        'is-loading': loading,
        'is-block': block
      },
      customClass
    ]"
    :style="customStyle"
    :disabled="disabled || loading"
    @click="handleClick"
    :type="nativeType"
  >
    <!-- 加载图标 -->
    <i v-if="loading" class="fa fa-spinner fa-spin mr-2"></i>
    
    <!-- 前置图标 -->
    <i v-if="icon && !loading" class="fa" :class="icon" :class="{ 'mr-2': $slots.default }"></i>
    
    <!-- 按钮内容 -->
    <slot></slot>
    
    <!-- 后置图标 -->
    <i v-if="suffixIcon && !loading" class="fa" :class="suffixIcon" :class="{ 'ml-2': $slots.default }"></i>
  </button>
</template>

<script setup>
import { defineProps, emit, computed } from 'vue'

const props = defineProps({
  // 按钮类型
  type: {
    type: String,
    default: 'primary',
    validator: (val) => ['primary', 'secondary', 'outline', 'text', 'success', 'warning', 'danger'].includes(val)
  },
  // 按钮尺寸
  size: {
    type: String,
    default: 'default',
    validator: (val) => ['small', 'default', 'large'].includes(val)
  },
  // 禁用状态
  disabled: {
    type: Boolean,
    default: false
  },
  // 加载状态
  loading: {
    type: Boolean,
    default: false
  },
  // 是否块级显示
  block: {
    type: Boolean,
    default: false
  },
  // 前置图标
  icon: {
    type: String,
    default: ''
  },
  // 后置图标
  suffixIcon: {
    type: String,
    default: ''
  },
  // 原生按钮类型
  nativeType: {
    type: String,
    default: 'button',
    validator: (val) => ['button', 'submit', 'reset'].includes(val)
  },
  // 自定义样式类
  customClass: {
    type: [String, Array, Object],
    default: ''
  },
  // 自定义内联样式
  customStyle: {
    type: Object,
    default: () => ({})
  }
})

const emit = emit('click')

// 处理点击事件
const handleClick = (e) => {
  if (!props.disabled && !props.loading) {
    emit('click', e)
  }
}

// 计算类型样式类
const typeClass = computed(() => {
  const typeMap = {
    primary: 'bg-primary text-white hover:bg-primary/90 border-primary',
    secondary: 'bg-secondary text-white hover:bg-secondary/90 border-secondary',
    outline: 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300',
    text: 'bg-transparent text-gray-700 hover:bg-gray-50 border-none',
    success: 'bg-green-600 text-white hover:bg-green-700 border-green-600',
    warning: 'bg-yellow-500 text-white hover:bg-yellow-600 border-yellow-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 border-red-600'
  }
  return typeMap[props.type]
})

// 计算尺寸样式类
const sizeClass = computed(() => {
  const sizeMap = {
    small: 'px-2 py-1 text-sm rounded',
    default: 'px-4 py-2 text-base rounded',
    large: 'px-6 py-3 text-lg rounded'
  }
  return sizeMap[props.size]
})
</script>

<style scoped>
.custom-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  border-radius: 0.375rem;
  transition: all 0.2s ease;
  cursor: pointer;
  border: 1px solid transparent;
}

/* 禁用状态 */
.is-disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 加载状态 */
.is-loading {
  opacity: 0.8;
  cursor: wait;
}

/* 块级显示 */
.is-block {
  display: flex;
  width: 100%;
}

/* 尺寸样式 */
.small {
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
}

.default {
  padding: 0.5rem 1rem;
  font-size: 1rem;
}

.large {
  padding: 0.75rem 1.5rem;
  font-size: 1.125rem;
}

/* 类型样式补充 */
.text {
  border: none !important;
}

.text:hover {
  background-color: #f9fafb !important;
}

.outline {
  background-color: white !important;
}

.outline:hover {
  background-color: #f9fafb !important;
}
</style>