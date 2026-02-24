<template>
  <div 
    class="card-hover-container"
    :class="[
      cardType, 
      size, 
      { 'is-disabled': disabled },
      customClass
    ]"
    :style="customStyle"
  >
    <!-- 卡片头部 -->
    <div v-if="title || showHeader" class="card-header">
      <h3 class="card-title">{{ title }}</h3>
      <slot name="header-actions"></slot>
    </div>
    
    <!-- 卡片主体 -->
    <div class="card-body">
      <slot></slot>
    </div>
    
    <!-- 卡片底部 -->
    <div v-if="showFooter || $slots.footer" class="card-footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup>
import { defineProps, computed } from 'vue'

const props = defineProps({
  // 卡片标题
  title: {
    type: String,
    default: ''
  },
  // 卡片类型（影响配色）
  cardType: {
    type: String,
    default: 'default',
    validator: (val) => ['default', 'primary', 'secondary', 'success', 'warning', 'danger'].includes(val)
  },
  // 卡片尺寸
  size: {
    type: String,
    default: 'default',
    validator: (val) => ['small', 'default', 'large'].includes(val)
  },
  // 是否禁用悬浮效果
  disabled: {
    type: Boolean,
    default: false
  },
  // 是否显示头部（即使没有标题）
  showHeader: {
    type: Boolean,
    default: false
  },
  // 是否显示底部
  showFooter: {
    type: Boolean,
    default: false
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

// 计算卡片类型对应的样式类
const cardTypeClass = computed(() => {
  const typeMap = {
    default: 'bg-white border border-gray-100',
    primary: 'bg-blue-50 border border-blue-100',
    secondary: 'bg-orange-50 border border-orange-100',
    success: 'bg-green-50 border border-green-100',
    warning: 'bg-yellow-50 border border-yellow-100',
    danger: 'bg-red-50 border border-red-100'
  }
  return typeMap[props.cardType]
})

// 计算尺寸对应的样式类
const sizeClass = computed(() => {
  const sizeMap = {
    small: 'p-3',
    default: 'p-6',
    large: 'p-8'
  }
  return sizeMap[props.size]
})
</script>

<style scoped>
.card-hover-container {
  border-radius: 0.5rem;
  transition: all 0.3s ease;
}

/* 悬浮效果（禁用时不生效） */
.card-hover-container:not(.is-disabled):hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

/* 禁用状态 */
.is-disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* 卡片头部 */
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #e5e7eb;
}

.card-title {
  font-size: 1.125rem;
  font-weight: 600;
  margin: 0;
}

/* 卡片底部 */
.card-footer {
  margin-top: 1rem;
  padding-top: 0.5rem;
  border-top: 1px solid #e5e7eb;
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

/* 尺寸样式 */
.small {
  padding: 0.75rem;
}

.default {
  padding: 1.5rem;
}

.large {
  padding: 2rem;
}
</style>