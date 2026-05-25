<script setup lang="ts">
import type { SelectOption } from '@/types'

interface Props {
  label?: string
  placeholder?: string
  errorMessage?: string
  disabled?: boolean
  modelValue?: string
  options: SelectOption[]
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  placeholder: 'Seleccionar...',
  errorMessage: '',
  disabled: false,
  modelValue: '',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="flex flex-col gap-1">
    <label v-if="label" class="text-sm font-medium text-gray-700">{{ label }}</label>
    <select
      :value="modelValue"
      :disabled="disabled"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
      :class="[
        'w-full rounded-lg border px-3 py-2 text-sm transition focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
        errorMessage ? 'border-danger bg-red-50' : 'border-border bg-white text-gray-900',
        disabled ? 'bg-gray-100 cursor-not-allowed text-gray-400' : '',
      ]"
    >
      <option value="" disabled>{{ placeholder }}</option>
      <option
        v-for="opt in options"
        :key="opt.value"
        :value="opt.value"
      >{{ opt.label }}</option>
    </select>
    <p v-if="errorMessage" class="text-xs text-danger mt-0.5">{{ errorMessage }}</p>
  </div>
</template>
