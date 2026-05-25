<script setup lang="ts">
interface Props {
  current: number
  total: number
  label?: string
}

const props = defineProps<Props>()

const pct = () => props.total > 0 ? Math.round((props.current / props.total) * 100) : 0
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <div class="flex justify-between items-center text-sm">
      <span class="text-gray-600">{{ label ?? `${current} de ${total} completadas` }}</span>
      <span class="font-semibold text-primary">{{ pct() }}%</span>
    </div>
    <div class="w-full bg-gray-200 rounded-full h-2">
      <div
        class="bg-secondary h-2 rounded-full transition-all duration-500"
        :style="{ width: `${pct()}%` }"
      />
    </div>
  </div>
</template>
