<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePageAnimation } from '@/composables/usePageAnimation'
import AppShell from '@/components/layout/AppShell.vue'
import BaseTabs from '@/components/ui/BaseTabs.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseTextarea from '@/components/ui/BaseTextarea.vue'
import DataTable from '@/components/ui/DataTable.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import ToastNotif from '@/components/ui/ToastNotif.vue'
import { useAuthStore } from '@/stores/auth'
import { useAlumnoStore } from '@/stores/alumno'
import type { TableColumn, SelectOption } from '@/types'

const auth = useAuthStore()
const alumno = useAlumnoStore()
const { visible } = usePageAnimation()

const activeTab = ref('mis-datos')
const tabs = [
  { id: 'mis-datos', label: 'Mis Datos' },
  { id: 'legajo', label: 'Legajo' },
  { id: 'solicitudes', label: 'Solicitudes' },
]

// ── Mis Datos ──────────────────────────────────────────────────────────────
const datosForm = ref({
  nombre: auth.user?.nombre?.split(' ').slice(0, 2).join(' ') ?? '',
  apellido: auth.user?.nombre?.split(' ').slice(2).join(' ') ?? '',
  cedula: auth.user?.cedula ?? '',
  email: auth.user?.email ?? '',
  telefono: auth.user?.telefono ?? '',
  celular: auth.user?.celular ?? '',
  direccion: auth.user?.direccion ?? '',
})

const showToast = ref(false)
const toastMsg = ref('')
const toastType = ref<'success' | 'error' | 'info'>('success')

function guardarDatos(): void {
  toastMsg.value = 'Datos actualizados correctamente.'
  toastType.value = 'success'
  showToast.value = true
}

// ── Legajo ─────────────────────────────────────────────────────────────────
const legajoColumns: TableColumn[] = [
  { key: 'año', label: 'Año' },
  { key: 'nombre', label: 'Materia' },
  { key: 'calificacion', label: 'Calificación' },
  { key: 'fechaExamen', label: 'Fecha Examen' },
  { key: 'instancia', label: 'Instancia' },
]

const legajoRows = computed(() =>
  [...alumno.materiasAprobadas].sort((a, b) => a.año - b.año)
)

// ── Solicitudes ────────────────────────────────────────────────────────────
const tipoSolicitud = ref('')
const solicForm = ref({
  motivo: '',
  planActual: auth.user?.carrera ?? '',
  planSolicitado: '',
  centroDestino: '',
  carreraDestino: '',
  fechaEgreso: '',
  req1: false,
  req2: false,
  materiaRevalidar: '',
  institucionOrigen: '',
  materiaEquivalente: '',
})

const tipoOpts: SelectOption[] = [
  { value: 'reactivacion', label: 'Reactivación de Ficha' },
  { value: 'cambio_plan', label: 'Cambio de Plan' },
  { value: 'pase', label: 'Pase' },
  { value: 'egreso', label: 'Egreso' },
  { value: 'revalida', label: 'Reválida' },
]
const planOpts: SelectOption[] = [
  { value: '01-2016', label: 'Plan 2016 - Magisterio' },
  { value: '01-2022', label: 'Plan 2022 - Magisterio' },
  { value: '02-2016', label: 'Plan 2016 - Ed. Inicial' },
]
const centroOpts: SelectOption[] = [
  { value: 'IINN', label: 'IINN - Institutos Normales "María Stagnero de Munar" y "Joaquín R. Sánchez"' },
  { value: 'IFD-CAN', label: 'IFD Canelones' },
  { value: 'IFD-SJ', label: 'IFD San José' },
]

function enviarSolicitud(): void {
  if (!tipoSolicitud.value) return
  alumno.enviarSolicitud(
    tipoSolicitud.value as 'reactivacion' | 'cambio_plan' | 'pase' | 'egreso' | 'revalida' | 'cambio_turno',
    {}
  )
  toastMsg.value = 'Solicitud enviada correctamente.'
  toastType.value = 'success'
  showToast.value = true
  tipoSolicitud.value = ''
  solicForm.value.motivo = ''
}

const historialColumns: TableColumn[] = [
  { key: 'tipo', label: 'Tipo' },
  { key: 'fecha', label: 'Fecha' },
  { key: 'estado', label: 'Estado' },
  { key: 'observaciones', label: 'Observaciones' },
]

const tipoLabels: Record<string, string> = {
  cambio_turno: 'Cambio de turno',
  revalida: 'Reválida',
  reactivacion: 'Reactivación de ficha',
  cambio_plan: 'Cambio de plan',
  pase: 'Pase',
  egreso: 'Egreso',
}

const historialRows = computed(() =>
  alumno.solicitudes.map(s => ({
    ...s,
    tipo: tipoLabels[s.tipo] ?? s.tipo,
  }))
)
</script>

<template>
  <AppShell>
    <div :class="['max-w-6xl mx-auto', visible ? 'page-enter' : 'opacity-0']">
      <!-- Header perfil -->
      <div :class="['flex items-center gap-4 mb-6', visible ? 'card-enter' : 'opacity-0']">
        <div class="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
          {{ auth.user?.nombre?.charAt(0) ?? 'A' }}
        </div>
        <div>
          <h1 class="text-xl font-bold text-gray-900">{{ auth.user?.nombre }}</h1>
          <p class="text-sm text-gray-500">CI: {{ auth.user?.cedula }} · {{ auth.user?.carrera }}</p>
        </div>
      </div>

      <div :class="['grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6', visible ? 'card-enter delay-100' : 'opacity-0']">
        <div class="bg-white rounded-[8px] border border-border px-4 py-3">
          <p class="text-xs text-gray-400 mb-1">Curso actual</p>
          <p class="text-base font-semibold text-gray-900">{{ auth.user?.['año'] }} años / {{ auth.user?.turno }}</p>
        </div>
        <div class="bg-white rounded-[8px] border border-border px-4 py-3">
          <p class="text-xs text-gray-400 mb-1">Promedio general</p>
          <p class="text-base font-semibold text-secondary">{{ alumno.promedioGeneral }}</p>
        </div>
        <div class="bg-white rounded-[8px] border border-border px-4 py-3">
          <p class="text-xs text-gray-400 mb-1">Solicitudes registradas</p>
          <p class="text-base font-semibold text-primary">{{ alumno.solicitudes.length }}</p>
        </div>
      </div>

      <BaseTabs :tabs="tabs" v-model="activeTab">
        <template #default="{ active }">

          <!-- TAB: Mis Datos -->
          <div v-if="active === 'mis-datos'" class="max-w-lg">
            <div :class="['bg-white rounded-[8px] border border-border p-6 flex flex-col gap-4', visible ? 'card-enter delay-150' : 'opacity-0']">
              <div class="grid grid-cols-2 gap-4">
                <BaseInput label="Nombre" v-model="datosForm.nombre" />
                <BaseInput label="Apellido" v-model="datosForm.apellido" />
              </div>
              <BaseInput label="Cédula de identidad" v-model="datosForm.cedula" :disabled="true" />
              <BaseInput label="Email" type="email" v-model="datosForm.email" />
              <div class="grid grid-cols-2 gap-4">
                <BaseInput label="Teléfono" v-model="datosForm.telefono" />
                <BaseInput label="Celular" v-model="datosForm.celular" />
              </div>
              <BaseInput label="Dirección" v-model="datosForm.direccion" placeholder="Av. 18 de Julio 1234" />
              <div class="pt-1">
                <BaseButton variant="primary" @click="guardarDatos">Guardar cambios</BaseButton>
              </div>
            </div>
          </div>

          <!-- TAB: Legajo -->
          <div v-else-if="active === 'legajo'" class="flex flex-col gap-5">
            <!-- Resumen -->
            <div :class="['grid grid-cols-3 gap-4', visible ? 'card-enter delay-100' : 'opacity-0']">
              <div class="bg-white rounded-[8px] border border-border p-4 text-center">
                <p class="text-2xl font-bold text-primary">{{ alumno.materiasAprobadas.length }}</p>
                <p class="text-xs text-gray-500 mt-1">Materias aprobadas</p>
              </div>
              <div class="bg-white rounded-[8px] border border-border p-4 text-center">
                <p class="text-2xl font-bold text-secondary">{{ alumno.promedioGeneral }}</p>
                <p class="text-xs text-gray-500 mt-1">Promedio general</p>
              </div>
              <div class="bg-white rounded-[8px] border border-border p-4 text-center">
                <p class="text-2xl font-bold text-warning">{{ auth.user?.año }}°</p>
                <p class="text-xs text-gray-500 mt-1">Año en curso</p>
              </div>
            </div>

            <DataTable :columns="legajoColumns" :rows="legajoRows as Record<string, unknown>[]">
              <template #cell-calificacion="{ value }">
                <span :class="[
                  'font-semibold',
                  Number(value) >= 10 ? 'text-secondary' : Number(value) >= 6 ? 'text-gray-900' : 'text-danger'
                ]">
                  {{ value }}
                </span>
              </template>
            </DataTable>
          </div>

          <!-- TAB: Solicitudes -->
          <div v-else-if="active === 'solicitudes'" class="flex flex-col gap-6 max-w-4xl">
            <div :class="['bg-white rounded-[8px] border border-border p-6 flex flex-col gap-4', visible ? 'card-enter delay-150' : 'opacity-0']">
              <BaseSelect
                label="Tipo de solicitud"
                :options="tipoOpts"
                v-model="tipoSolicitud"
                placeholder="Seleccionar tipo..."
              />

              <!-- Reactivación -->
              <template v-if="tipoSolicitud === 'reactivacion'">
                <BaseTextarea label="Motivo" v-model="solicForm.motivo" placeholder="Describa el motivo de la reactivación..." :rows="4" />
              </template>

              <!-- Cambio de Plan -->
              <template v-else-if="tipoSolicitud === 'cambio_plan'">
                <BaseInput label="Plan actual" v-model="solicForm.planActual" :disabled="true" />
                <BaseSelect label="Plan solicitado" :options="planOpts" v-model="solicForm.planSolicitado" placeholder="Seleccionar plan..." />
                <BaseTextarea label="Motivo" v-model="solicForm.motivo" placeholder="Justificación del cambio de plan..." :rows="3" />
              </template>

              <!-- Pase -->
              <template v-else-if="tipoSolicitud === 'pase'">
                <BaseSelect label="Centro destino" :options="centroOpts" v-model="solicForm.centroDestino" placeholder="Seleccionar centro..." />
                <BaseInput label="Carrera destino" v-model="solicForm.carreraDestino" placeholder="Ej: Magisterio" />
                <BaseTextarea label="Motivo" v-model="solicForm.motivo" placeholder="Motivo del pase..." :rows="3" />
              </template>

              <!-- Egreso -->
              <template v-else-if="tipoSolicitud === 'egreso'">
                <BaseInput label="Fecha estimada de egreso" type="date" v-model="solicForm.fechaEgreso" />
                <div class="flex flex-col gap-2">
                  <label class="text-sm font-medium text-gray-700">Confirmación de requisitos</label>
                  <label class="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input type="checkbox" v-model="solicForm.req1" class="rounded border-border text-primary focus:ring-primary" />
                    He aprobado todas las materias requeridas
                  </label>
                  <label class="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input type="checkbox" v-model="solicForm.req2" class="rounded border-border text-primary focus:ring-primary" />
                    He completado las horas de práctica docente
                  </label>
                </div>
              </template>

              <!-- Reválida -->
              <template v-else-if="tipoSolicitud === 'revalida'">
                <BaseInput label="Materia a revalidar" v-model="solicForm.materiaRevalidar" placeholder="Nombre de la materia" />
                <BaseInput label="Institución de origen" v-model="solicForm.institucionOrigen" placeholder="Ej: Universidad ORT" />
                <BaseInput label="Materia equivalente" v-model="solicForm.materiaEquivalente" placeholder="Nombre en institución de origen" />
                <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-xs text-yellow-700">
                  La documentación deberá entregarse en formato físico en la secretaría del centro.
                </div>
              </template>

              <div v-if="tipoSolicitud" class="pt-1">
                <BaseButton variant="primary" @click="enviarSolicitud">Enviar solicitud</BaseButton>
              </div>
            </div>

            <!-- Historial solicitudes -->
            <div>
              <h2 class="text-sm font-semibold text-gray-900 mb-3">Historial de solicitudes</h2>
              <DataTable
                :columns="historialColumns"
                :rows="historialRows as Record<string, unknown>[]"
                empty-message="No hay solicitudes registradas."
              >
                <template #cell-estado="{ value }">
                  <StatusBadge :status="String(value)" />
                </template>
                <template #cell-observaciones="{ value }">
                  <span class="text-xs text-gray-500">{{ value ?? '—' }}</span>
                </template>
              </DataTable>
            </div>
          </div>

        </template>
      </BaseTabs>
    </div>

    <ToastNotif v-model="showToast" :message="toastMsg" :type="toastType" />
  </AppShell>
</template>
