<script setup lang="ts">
import type { BadgeStatus } from '@/types'

interface Props {
  status: BadgeStatus | string
}

defineProps<Props>()

const MAP: Record<string, { label: string; classes: string }> = {
  pendiente:   { label: 'Pendiente',   classes: 'bg-yellow-100 text-yellow-800' },
  aprobada:    { label: 'Aprobada',    classes: 'bg-green-100 text-green-800' },
  rechazada:   { label: 'Rechazada',   classes: 'bg-red-100 text-red-800' },
  revision:    { label: 'En revisión', classes: 'bg-blue-100 text-blue-800' },
  completada:  { label: 'Completada',  classes: 'bg-emerald-100 text-emerald-800' },
}

function getInfo(status: string) {
  return MAP[status] ?? { label: status, classes: 'bg-gray-100 text-gray-800' }
}
</script>

<template>
  <span
    :class="[
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
      getInfo(status).classes,
    ]"
  >
    {{ getInfo(status).label }}
  </span>
</template>
