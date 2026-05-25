<script setup lang="ts">
import type { ButtonVariant } from '@/types'

interface Props {
  variant?: ButtonVariant
  loading?: boolean
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  loading: false,
  disabled: false,
  type: 'button',
  size: 'md',
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2',
      {
        'px-3 py-1.5 text-sm': size === 'sm',
        'px-4 py-2 text-sm': size === 'md',
        'px-6 py-3 text-base': size === 'lg',
      },
      {
        'bg-primary text-white hover:bg-primary-dark focus:ring-primary disabled:opacity-50': variant === 'primary',
        'bg-white text-primary border border-primary hover:bg-blue-50 focus:ring-primary disabled:opacity-50': variant === 'secondary',
        'bg-danger text-white hover:bg-red-600 focus:ring-danger disabled:opacity-50': variant === 'danger',
        'bg-transparent text-gray-600 hover:bg-gray-100 focus:ring-gray-300 disabled:opacity-50': variant === 'ghost',
      },
      { 'cursor-not-allowed': disabled || loading },
    ]"
  >
    <svg
      v-if="loading"
      class="animate-spin -ml-1 mr-2 h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
    <slot />
  </button>
</template>
