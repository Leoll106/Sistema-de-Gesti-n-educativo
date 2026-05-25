<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'
import type { ToastType } from '@/types'

interface Props {
  modelValue: boolean
  message: string
  type?: ToastType
  duration?: number
}

const props = withDefaults(defineProps<Props>(), {
  type: 'success',
  duration: 3000,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

let timer: ReturnType<typeof setTimeout> | null = null

watch(() => props.modelValue, (val) => {
  if (val) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => emit('update:modelValue', false), props.duration)
  }
})

onUnmounted(() => { if (timer) clearTimeout(timer) })

const icons: Record<ToastType, string> = {
  success: 'M5 13l4 4L19 7',
  error: 'M6 18L18 6M6 6l12 12',
  info: 'M13 16h-1v-4h-1m1-4h.01',
}

const classes: Record<ToastType, string> = {
  success: 'bg-green-600',
  error: 'bg-danger',
  info: 'bg-primary',
}
</script>

<template>
  <Teleport to="body">
    <Transition name="toast">
      <div
        v-if="modelValue"
        :class="[
          'fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg text-white min-w-[260px] max-w-sm',
          classes[type],
        ]"
      >
        <svg class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" :d="icons[type]" />
        </svg>
        <span class="text-sm font-medium flex-1">{{ message }}</span>
        <button
          @click="emit('update:modelValue', false)"
          class="text-white/70 hover:text-white transition"
          aria-label="Cerrar notificación"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.toast-enter-active, .toast-leave-active { transition: all 0.3s ease; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(1rem); }
</style>
