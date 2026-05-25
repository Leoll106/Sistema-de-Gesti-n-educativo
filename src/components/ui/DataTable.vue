<script setup lang="ts">
import type { TableColumn } from '@/types'

interface Props {
  columns: TableColumn[]
  rows: Record<string, unknown>[]
  emptyMessage?: string
}

withDefaults(defineProps<Props>(), {
  emptyMessage: 'No hay datos disponibles.',
})
</script>

<template>
  <div class="overflow-x-auto rounded-lg border border-border">
    <table class="min-w-full text-sm">
      <thead>
        <tr class="bg-[#E8ECF2] text-left">
          <th
            v-for="col in columns"
            :key="col.key"
            class="px-4 py-3 font-semibold text-gray-700 whitespace-nowrap"
          >
            {{ col.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="!rows.length">
          <td :colspan="columns.length" class="px-4 py-8 text-center text-gray-400 italic">
            {{ emptyMessage }}
          </td>
        </tr>
        <tr
          v-for="(row, idx) in rows"
          :key="idx"
          :class="[
            'border-t border-border transition-colors',
            idx % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]',
            'hover:bg-[#EBF0FB]',
          ]"
        >
          <td
            v-for="col in columns"
            :key="col.key"
            class="px-4 py-3 text-gray-700 align-top whitespace-normal"
          >
            <slot :name="`cell-${col.key}`" :value="row[col.key]" :row="row">
              {{ row[col.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
