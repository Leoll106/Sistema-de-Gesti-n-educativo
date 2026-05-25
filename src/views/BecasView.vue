<script setup lang="ts">
import { ref } from 'vue'
import { usePageAnimation } from '@/composables/usePageAnimation'
import AppShell from '@/components/layout/AppShell.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseTextarea from '@/components/ui/BaseTextarea.vue'
import DataTable from '@/components/ui/DataTable.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import ToastNotif from '@/components/ui/ToastNotif.vue'
import { useAlumnoStore } from '@/stores/alumno'
import type { TableColumn, SelectOption } from '@/types'

const alumno = useAlumnoStore()
const { visible } = usePageAnimation()

const showModal = ref(false)
const becaForm = ref({ tipo: '', motivo: '' })
const showToast = ref(false)

const tipoOpts: SelectOption[] = [
  { value: 'socioeconomica', label: 'Beca Socioeconómica' },
  { value: 'desempenho', label: 'Beca por Desempeño Académico' },
  { value: 'distancia', label: 'Beca por Distancia' },
]

const documentacion: Record<string, string[]> = {
  socioeconomica: [
    'Constancia de ingresos familiares (últimos 3 meses)',
    'Declaración jurada de situación patrimonial',
    'Recibo de alquiler o escritura de vivienda',
    'Certificado de nacimiento',
  ],
  desempenho: [
    'Historial académico actualizado',
    'Carta de recomendación docente',
    'Comprobante de no adeudar materias de años anteriores',
  ],
  distancia: [
    'Comprobante de domicilio con distancia al centro de estudios',
    'Recibo de transporte o carta de empresa de ómnibus',
    'Declaración jurada de residencia',
  ],
}

function enviarBeca(): void {
  if (!becaForm.value.tipo) return
  alumno.enviarBeca(becaForm.value.tipo as 'socioeconomica' | 'desempenho' | 'distancia')
  showModal.value = false
  showToast.value = true
  becaForm.value = { tipo: '', motivo: '' }
}

const historialColumns: TableColumn[] = [
  { key: 'fecha', label: 'Fecha' },
  { key: 'tipoLabel', label: 'Tipo' },
  { key: 'estado', label: 'Estado' },
  { key: 'observaciones', label: 'Observaciones' },
]

const historialRows = alumno.becaSolicitudes.map(b => ({
  ...b,
  tipoLabel: tipoOpts.find(t => t.value === b.tipo)?.label ?? b.tipo,
}))

const tiposBecaInfo = [
  {
    tipo: 'Socioeconómica',
    desc: 'Para estudiantes con dificultades económicas comprobables mediante documentación.',
    color: 'bg-blue-50 border-blue-200 text-blue-800',
  },
  {
    tipo: 'Desempeño Académico',
    desc: 'Para estudiantes con destacado rendimiento académico en años anteriores.',
    color: 'bg-green-50 border-green-200 text-green-800',
  },
  {
    tipo: 'Distancia',
    desc: 'Para estudiantes que residen a más de 40 km del centro educativo.',
    color: 'bg-purple-50 border-purple-200 text-purple-800',
  },
]
</script>

<template>
  <AppShell>
    <div :class="['max-w-5xl mx-auto flex flex-col gap-6', visible ? 'page-enter' : 'opacity-0']">
      <div :class="['bg-white rounded-[8px] border border-border px-6 py-5', visible ? 'slide-down' : 'opacity-0']">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <p class="text-xs uppercase tracking-widest text-primary font-semibold mb-1">Apoyo estudiantil</p>
            <h1 class="text-xl font-bold text-gray-900">Becas</h1>
            <p class="text-sm text-gray-500 mt-1">Consulta alternativas de apoyo y el estado de tus solicitudes.</p>
          </div>
          <div class="grid grid-cols-3 gap-2 lg:min-w-[360px]">
            <div class="rounded-lg bg-blue-50 px-3 py-2">
              <p class="text-[11px] text-blue-500 font-medium">Tipos</p>
              <p class="text-sm font-semibold text-blue-900">{{ tiposBecaInfo.length }}</p>
            </div>
            <div class="rounded-lg bg-green-50 px-3 py-2">
              <p class="text-[11px] text-green-600 font-medium">Historial</p>
              <p class="text-sm font-semibold text-green-900">{{ historialRows.length }}</p>
            </div>
            <div class="rounded-lg bg-yellow-50 px-3 py-2">
              <p class="text-[11px] text-yellow-600 font-medium">Estado</p>
              <p class="text-sm font-semibold text-yellow-900">Sin activa</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Estado actual -->
      <div :class="['bg-white rounded-[8px] border border-border p-6 flex items-start justify-between gap-4', visible ? 'card-enter delay-100' : 'opacity-0']">
        <div>
          <div class="flex items-center gap-2 mb-2">
            <div class="w-3 h-3 rounded-full bg-gray-300"></div>
            <span class="font-semibold text-gray-700">Sin beca activa</span>
          </div>
          <p class="text-sm text-gray-500 mb-4">Actualmente no tienes ninguna beca vigente. Puedes solicitar una beca según los criterios disponibles.</p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="(b, i) in tiposBecaInfo"
              :key="b.tipo"
              :class="['text-xs px-2.5 py-1 rounded-full border font-medium', b.color]"
            >
              {{ b.tipo }}
            </span>
          </div>
        </div>
        <BaseButton variant="primary" @click="showModal = true" class="flex-shrink-0">
          Solicitar Beca
        </BaseButton>
      </div>

      <!-- Tipos de beca -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div
          v-for="(b, i) in tiposBecaInfo"
          :key="b.tipo"
          :class="['bg-white rounded-[8px] border border-border p-4', visible ? 'card-enter' : 'opacity-0']" :style="visible ? `animation-delay: ${200 + i * 60}ms` : ''"
        >
          <h3 class="text-sm font-semibold text-gray-800 mb-1">{{ b.tipo }}</h3>
          <p class="text-xs text-gray-400 leading-relaxed">{{ b.desc }}</p>
        </div>
      </div>

      <!-- Historial -->
      <div>
        <h2 class="text-base font-semibold text-gray-900 mb-3">Historial de solicitudes</h2>
        <DataTable :columns="historialColumns" :rows="historialRows as Record<string, unknown>[]" empty-message="No tienes solicitudes previas.">
          <template #cell-estado="{ value }">
            <StatusBadge :status="String(value)" />
          </template>
          <template #cell-observaciones="{ value }">
            <span class="text-xs text-gray-500 max-w-xs block truncate" :title="String(value ?? '')">
              {{ value ?? '—' }}
            </span>
          </template>
        </DataTable>
      </div>
    </div>

    <!-- Modal Solicitar Beca -->
    <BaseModal v-model="showModal" title="Solicitar Beca" size="md">
      <div class="flex flex-col gap-4">
        <BaseSelect
          label="Tipo de beca"
          :options="tipoOpts"
          v-model="becaForm.tipo"
          placeholder="Seleccionar tipo..."
        />

        <BaseTextarea
          label="Motivo de solicitud"
          placeholder="Describe brevemente el motivo de tu solicitud..."
          v-model="becaForm.motivo"
          :rows="4"
        />

        <!-- Documentación requerida -->
        <div v-if="becaForm.tipo" class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p class="text-sm font-semibold text-yellow-800 mb-2">Documentación requerida</p>
          <ul class="flex flex-col gap-1">
            <li
              v-for="doc in documentacion[becaForm.tipo]"
              :key="doc"
              class="flex items-start gap-2 text-sm text-yellow-700"
            >
              <svg class="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              {{ doc }}
            </li>
          </ul>
          <p class="text-xs text-yellow-600 mt-2 italic">* La documentación deberá presentarse en formato físico en la oficina correspondiente.</p>
        </div>
      </div>

      <template #footer>
        <BaseButton variant="ghost" @click="showModal = false">Cancelar</BaseButton>
        <BaseButton variant="primary" :disabled="!becaForm.tipo" @click="enviarBeca">
          Enviar solicitud
        </BaseButton>
      </template>
    </BaseModal>

    <ToastNotif v-model="showToast" message="Solicitud de beca enviada correctamente." type="success" />
  </AppShell>
</template>
