<script setup lang="ts">
import { ref } from 'vue'
import { usePageAnimation } from '@/composables/usePageAnimation'
import AppShell from '@/components/layout/AppShell.vue'
import BaseTabs from '@/components/ui/BaseTabs.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import DataTable from '@/components/ui/DataTable.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import ToastNotif from '@/components/ui/ToastNotif.vue'
import { useAlumnoStore } from '@/stores/alumno'
import { useAuthStore } from '@/stores/auth'
import type { TableColumn, SelectOption } from '@/types'

const alumno = useAlumnoStore()
const auth = useAuthStore()
const { visible } = usePageAnimation()

const activeTab = ref('reinscripcion')
const tabs = [
  { id: 'reinscripcion', label: 'Reinscripción' },
  { id: 'preinscripcion', label: 'Preinscripción' },
  { id: 'examen', label: 'Inscripción a Examen' },
]

// ── Reinscripción ──────────────────────────────────────────────────────────
const showReinscripcionModal = ref(false)
const showOferta = ref(false)
const reinscForm = ref({
  centro: auth.user?.centro ?? '',
  carrera: auth.user?.carrera ?? '',
  especialidad: auth.user?.especialidad ?? '',
  modalidad: auth.user?.modalidad ?? '',
  año: String(auth.user?.año ?? 3),
  turno: auth.user?.turno ?? '',
  grupo: '',
})

const reinsColumns: TableColumn[] = [
  { key: 'id', label: 'ID Inscripción' },
  { key: 'fecha', label: 'Fecha' },
  { key: 'centro', label: 'Centro' },
  { key: 'carrera', label: 'Carrera' },
  { key: 'especialidad', label: 'Especialidad' },
  { key: 'año', label: 'Año' },
  { key: 'modalidad', label: 'Modalidad' },
  { key: 'estado', label: 'Estado' },
]

const ofertaColumns: TableColumn[] = [
  { key: 'id', label: 'ID' },
  { key: 'asignatura', label: 'Asignatura' },
  { key: 'cantCursos', label: 'Cant. Cursos' },
  { key: 'curso', label: 'Curso' },
  { key: 'grupos', label: 'Grupos' },
  { key: 'tipo', label: 'Tipo' },
  { key: 'turno', label: 'Turno' },
  { key: 'horario', label: 'Horario' },
  { key: 'sede', label: 'Sede' },
  { key: 'estado', label: 'Estado' },
]

const ofertaRows = alumno.materiasActuales.map((m, i) => ({
  id: `OF${String(i + 1).padStart(3, '0')}`,
  asignatura: m.nombre,
  cantCursos: 2,
  curso: `${auth.user?.año}0${i + 1}`,
  grupos: 'A, B',
  tipo: 'Presencial',
  turno: 'Matutino',
  horario: `${8 + i}:00 - ${9 + i}:30`,
  sede: 'Sede Central',
  estado: 'Activo',
}))

function guardarReinscripcion(): void {
  alumno.enviarReinscripcion({
    centro: reinscForm.value.centro,
    carrera: reinscForm.value.carrera,
    especialidad: reinscForm.value.especialidad,
    año: parseInt(reinscForm.value.año),
    modalidad: reinscForm.value.modalidad,
  })
  showReinscripcionModal.value = false
  showOferta.value = false
  toastMsg.value = 'Reinscripción enviada correctamente.'
  toastType.value = 'success'
  showToast.value = true
}

// ── Preinscripción ─────────────────────────────────────────────────────────
const preiForm = ref({ centro: '', carrera: '', especialidad: '', modalidad: '', turno: '' })
const showPreiSuccess = ref(false)

function enviarPreinscripcion(): void {
  showPreiSuccess.value = false
  toastMsg.value = 'Preinscripción enviada correctamente.'
  toastType.value = 'success'
  showToast.value = true
  preiForm.value = { centro: '', carrera: '', especialidad: '', modalidad: '', turno: '' }
}

// ── Inscripción a examen ───────────────────────────────────────────────────
const examForm = ref({ materia: '', turno: '', fecha: '', sede: '' })
const showExamConfirm = ref(false)

const materiaOpts: SelectOption[] = alumno.materiasActuales.map(m => ({
  value: m.id, label: m.nombre,
}))
const fechasOpts: SelectOption[] = [
  { value: '2026-07-07', label: '7 de julio 2026' },
  { value: '2026-07-09', label: '9 de julio 2026' },
  { value: '2026-07-14', label: '14 de julio 2026' },
]
const sedeOpts: SelectOption[] = [
  { value: 'sede1', label: 'Sede Central — Montevideo' },
  { value: 'sede2', label: 'Sede Norte — Montevideo' },
]
const turnoOpts: SelectOption[] = [
  { value: 'matutino', label: 'Matutino' },
  { value: 'vespertino', label: 'Vespertino' },
  { value: 'nocturno', label: 'Nocturno' },
]
const añoOpts: SelectOption[] = [
  { value: '1', label: '1er año' },
  { value: '2', label: '2do año' },
  { value: '3', label: '3er año' },
]
const modalidadOpts: SelectOption[] = [
  { value: 'Presencial', label: 'Presencial' },
  { value: 'Semipresencial', label: 'Semipresencial' },
  { value: 'A distancia', label: 'A distancia' },
]
const centroOpts: SelectOption[] = [
  { value: 'IINN', label: "IINN - Institutos Normales 'María Stagnero de Munar' y 'Joaquín R. Sánchez'" },
  { value: 'IFD-MVD', label: 'IFD Montevideo' },
  { value: 'IFD-CAN', label: 'IFD Canelones' },
]
const carreraOpts: SelectOption[] = [
  { value: '01', label: '01 - Magisterio' },
  { value: '02', label: '02 - Educación Inicial' },
  { value: '03', label: '03 - Profesorado' },
]
const especialidadOpts: SelectOption[] = [
  { value: 'primaria', label: 'Maestro de Educación Primaria' },
  { value: 'inicial', label: 'Maestra de Educación Inicial' },
]

function inscribirExamen(): void {
  showExamConfirm.value = false
  toastMsg.value = 'Inscripción a examen registrada exitosamente.'
  toastType.value = 'success'
  showToast.value = true
  examForm.value = { materia: '', turno: '', fecha: '', sede: '' }
}

const selectedMateriaName = () =>
  materiaOpts.find(m => m.value === examForm.value.materia)?.label ?? ''

// ── Toast ──────────────────────────────────────────────────────────────────
const showToast = ref(false)
const toastMsg = ref('')
const toastType = ref<'success' | 'error' | 'info'>('success')
</script>

<template>
  <AppShell>
    <div :class="['max-w-7xl mx-auto', visible ? 'page-enter' : 'opacity-0']">
      <div :class="['bg-white rounded-[8px] border border-border px-6 py-5 mb-5', visible ? 'slide-down' : 'opacity-0']">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <p class="text-xs uppercase tracking-widest text-primary font-semibold mb-1">Gestion academica</p>
            <h1 class="text-xl font-bold text-gray-900">Inscripciones</h1>
            <p class="text-sm text-gray-500 mt-1">Reinscripciones, preinscripciones e instancias de examen en un solo lugar.</p>
          </div>
          <div class="grid grid-cols-3 gap-2 lg:min-w-[360px]">
            <div class="rounded-lg bg-blue-50 px-3 py-2">
              <p class="text-[11px] text-blue-500 font-medium">Reinscripciones</p>
              <p class="text-sm font-semibold text-blue-900">{{ alumno.reinscripciones.length }}</p>
            </div>
            <div class="rounded-lg bg-green-50 px-3 py-2">
              <p class="text-[11px] text-green-600 font-medium">Materias</p>
              <p class="text-sm font-semibold text-green-900">{{ alumno.materiasActuales.length }}</p>
            </div>
            <div class="rounded-lg bg-yellow-50 px-3 py-2">
              <p class="text-[11px] text-yellow-600 font-medium">Turno</p>
              <p class="text-sm font-semibold text-yellow-900">{{ auth.user?.turno }}</p>
            </div>
          </div>
        </div>
      </div>

      <BaseTabs :tabs="tabs" v-model="activeTab">
        <template #default="{ active }">

          <!-- TAB: Reinscripción -->
          <div v-if="active === 'reinscripcion'">
            <div class="flex justify-between items-center mb-4">
              <p class="text-sm text-gray-500">Historial de reinscripciones realizadas.</p>
              <BaseButton @click="showReinscripcionModal = true" variant="primary" size="sm">
                + Nueva Reinscripción
              </BaseButton>
            </div>

            <DataTable :columns="reinsColumns" :rows="alumno.reinscripciones as Record<string, unknown>[]">
              <template #cell-estado="{ value }">
                <StatusBadge :status="String(value)" />
              </template>
            </DataTable>
          </div>

          <!-- TAB: Preinscripción -->
          <div v-else-if="active === 'preinscripcion'" class="max-w-4xl">
            <p class="text-sm text-gray-500 mb-5">Completa el formulario para registrar una preinscripción.</p>
            <div class="bg-white rounded-[8px] border border-border p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <BaseSelect label="Centro" :options="centroOpts" v-model="preiForm.centro" placeholder="Seleccionar centro..." />
              <BaseSelect label="Carrera" :options="carreraOpts" v-model="preiForm.carrera" placeholder="Seleccionar carrera..." />
              <BaseSelect label="Especialidad" :options="especialidadOpts" v-model="preiForm.especialidad" placeholder="Seleccionar especialidad..." />
              <BaseSelect label="Modalidad" :options="modalidadOpts" v-model="preiForm.modalidad" placeholder="Seleccionar modalidad..." />
              <BaseSelect label="Turno" :options="turnoOpts" v-model="preiForm.turno" placeholder="Seleccionar turno..." />
              <div class="md:col-span-2 pt-2">
                <BaseButton @click="enviarPreinscripcion" variant="primary">Enviar preinscripción</BaseButton>
              </div>
            </div>
          </div>

          <!-- TAB: Inscripción a Examen -->
          <div v-else-if="active === 'examen'" class="max-w-4xl">
            <p class="text-sm text-gray-500 mb-5">Selecciona la materia y el turno para inscribirte a examen.</p>
            <div class="bg-white rounded-[8px] border border-border p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <BaseSelect label="Materia" :options="materiaOpts" v-model="examForm.materia" placeholder="Seleccionar materia..." />
              <BaseSelect label="Turno" :options="turnoOpts" v-model="examForm.turno" placeholder="Seleccionar turno..." />
              <BaseSelect label="Fecha disponible" :options="fechasOpts" v-model="examForm.fecha" placeholder="Seleccionar fecha..." />
              <BaseSelect label="Sede" :options="sedeOpts" v-model="examForm.sede" placeholder="Seleccionar sede..." />

              <!-- Resumen -->
              <div
                v-if="examForm.materia && examForm.fecha && examForm.sede"
                class="md:col-span-2 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm"
              >
                <p class="font-medium text-primary mb-2">Resumen de inscripción</p>
                <div class="flex flex-col gap-1 text-gray-600">
                  <p><span class="font-medium">Materia:</span> {{ selectedMateriaName() }}</p>
                  <p><span class="font-medium">Fecha:</span> {{ examForm.fecha }}</p>
                  <p><span class="font-medium">Turno:</span> {{ examForm.turno }}</p>
                  <p><span class="font-medium">Sede:</span> {{ sedeOpts.find(s => s.value === examForm.sede)?.label }}</p>
                </div>
              </div>

              <div class="md:col-span-2 pt-1">
                <BaseButton
                  @click="inscribirExamen"
                  variant="primary"
                  :disabled="!examForm.materia || !examForm.fecha || !examForm.sede"
                >
                  Inscribirse al examen
                </BaseButton>
              </div>
            </div>
          </div>
        </template>
      </BaseTabs>
    </div>

    <!-- Modal Reinscripción -->
    <BaseModal v-model="showReinscripcionModal" title="Nueva Reinscripción" size="lg">
      <div class="flex flex-col gap-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <BaseInput label="Centro" v-model="reinscForm.centro" />
          <BaseInput label="Carrera" v-model="reinscForm.carrera" />
          <BaseInput label="Especialidad" v-model="reinscForm.especialidad" />
          <BaseSelect label="Modalidad" :options="modalidadOpts" v-model="reinscForm.modalidad" placeholder="Seleccionar..." />
          <BaseSelect label="Año" :options="añoOpts" v-model="reinscForm.año" placeholder="Seleccionar..." />
          <BaseSelect label="Turno Preferido" :options="turnoOpts" v-model="reinscForm.turno" placeholder="Seleccionar..." />
          <BaseInput label="Grupo" v-model="reinscForm.grupo" placeholder="Ej: A" />
        </div>

        <div class="pt-2">
          <BaseButton @click="showOferta = !showOferta" variant="secondary" size="sm">
            {{ showOferta ? 'Ocultar Oferta' : 'Mostrar Oferta Académica' }}
          </BaseButton>
        </div>

        <div v-if="showOferta" class="mt-2">
          <p class="text-sm font-medium text-gray-700 mb-3">Oferta académica disponible:</p>
          <DataTable :columns="ofertaColumns" :rows="ofertaRows" />
        </div>
      </div>

      <template #footer>
        <BaseButton variant="ghost" @click="showReinscripcionModal = false">Descartar</BaseButton>
        <BaseButton variant="primary" @click="guardarReinscripcion">Guardar reinscripción</BaseButton>
      </template>
    </BaseModal>

    <ToastNotif v-model="showToast" :message="toastMsg" :type="toastType" />
  </AppShell>
</template>
