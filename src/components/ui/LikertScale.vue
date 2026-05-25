<script setup lang="ts">
import { ref, watch } from 'vue'

interface Props {
  criterios: string[]
  modelValue?: Record<string, number>
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: () => ({}),
})

const emit = defineEmits<{
  'update:modelValue': [scores: Record<string, number>]
}>()

const scores = ref<Record<string, number>>({ ...props.modelValue })

watch(() => props.modelValue, (v) => { scores.value = { ...v } })

function setScore(criterio: string, val: number): void {
  scores.value = { ...scores.value, [criterio]: val }
  emit('update:modelValue', { ...scores.value })
}

const labels: Record<number, string> = {
  1: 'Muy malo',
  2: 'Malo',
  3: 'Regular',
  4: 'Bueno',
  5: 'Excelente',
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <div
      v-for="criterio in criterios"
      :key="criterio"
      class="flex flex-col gap-2"
    >
      <span class="text-sm font-medium text-gray-700">{{ criterio }}</span>
      <div class="flex gap-2">
        <button
          v-for="n in 5"
          :key="n"
          type="button"
          @click="setScore(criterio, n)"
          :title="labels[n]"
          :class="[
            'w-9 h-9 rounded-lg border-2 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-primary',
            scores[criterio] === n
              ? 'bg-primary border-primary text-white'
              : 'border-border bg-white text-gray-500 hover:border-primary hover:text-primary',
          ]"
        >
          {{ n }}
        </button>
        <span v-if="scores[criterio]" class="text-xs text-gray-400 self-center ml-1">
          {{ labels[scores[criterio]] }}
        </span>
      </div>
    </div>
  </div>
</template>
