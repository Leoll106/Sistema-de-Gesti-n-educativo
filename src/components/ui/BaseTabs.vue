<script setup lang="ts">
import { ref, watch } from 'vue'
import type { TabItem } from '@/types'

interface Props {
  tabs: TabItem[]
  modelValue?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
})

const emit = defineEmits<{
  'update:modelValue': [id: string]
}>()

const active = ref(props.modelValue || (props.tabs[0]?.id ?? ''))

watch(() => props.modelValue, (v) => { if (v) active.value = v })

function select(id: string): void {
  active.value = id
  emit('update:modelValue', id)
}
</script>

<template>
  <div>
    <div class="flex border-b border-border gap-1">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="select(tab.id)"
        :class="[
          'px-4 py-2.5 text-sm font-medium transition-all focus:outline-none',
          active === tab.id
            ? 'border-b-2 border-primary text-primary'
            : 'text-gray-500 hover:text-gray-800 hover:border-b-2 hover:border-gray-300',
        ]"
      >
        {{ tab.label }}
      </button>
    </div>
    <div class="mt-4">
      <slot :active="active" />
    </div>
  </div>
</template>
