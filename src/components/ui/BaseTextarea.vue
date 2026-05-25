<script setup lang="ts">
interface Props {
  label?: string
  placeholder?: string
  errorMessage?: string
  rows?: number
  modelValue?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  placeholder: '',
  errorMessage: '',
  rows: 3,
  modelValue: '',
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="flex flex-col gap-1">
    <label v-if="label" class="text-sm font-medium text-gray-700">{{ label }}</label>
    <textarea
      :value="modelValue"
      :placeholder="placeholder"
      :rows="rows"
      :disabled="disabled"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
      :class="[
        'w-full rounded-lg border px-3 py-2 text-sm transition focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none',
        errorMessage ? 'border-danger bg-red-50' : 'border-border bg-white text-gray-900',
        disabled ? 'bg-gray-100 cursor-not-allowed text-gray-400' : '',
      ]"
    />
    <p v-if="errorMessage" class="text-xs text-danger mt-0.5">{{ errorMessage }}</p>
  </div>
</template>
