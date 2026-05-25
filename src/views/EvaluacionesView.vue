<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePageAnimation } from '@/composables/usePageAnimation'
import AppShell from '@/components/layout/AppShell.vue'
import BaseTabs from '@/components/ui/BaseTabs.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseTextarea from '@/components/ui/BaseTextarea.vue'
import DataTable from '@/components/ui/DataTable.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import LikertScale from '@/components/ui/LikertScale.vue'
import ToastNotif from '@/components/ui/ToastNotif.vue'
import { useAlumnoStore } from '@/stores/alumno'
import type { TableColumn, SelectOption } from '@/types'

const alumno = useAlumnoStore()
const { visible } = usePageAnimation()

const activeTab = ref('mis-evaluaciones')
const tabs = [
  { id: 'mis-evaluaciones', label: 'Mis Evaluaciones' },
  { id: 'informes', label: 'Informes' },
]

// ── Eval Docente ───────────────────────────────────────────────────────────
const criteriosDocente = [
  'Puntualidad y asistencia',
  'Claridad expositiva',
  'Dominio del contenido',
  'Trato con el estudiante',
  'Cumplimiento del programa',
]

const showEvalDocModal = ref(false)
const currentDocente = ref<{ id: string; nombre: string; materia: string } | null>(null)
const evalDocScores = ref<Record<string, number>>({})
const evalDocComentario = ref('')

function openEvalDoc(docenteId: string): void {
  const doc = alumno.docentes.find(d => d.id === docenteId)
  if (!doc) return
  currentDocente.value = doc
  evalDocScores.value = {}
  evalDocComentario.value = ''
  showEvalDocModal.value = true
}

function saveEvalDoc(): void {
  if (!currentDocente.value) return
  alumno.guardarEvaluacionDocente(currentDocente.value.id, evalDocScores.value, evalDocComentario.value)
  showEvalDocModal.value = false
  toastMsg.value = 'Evaluación guardada correctamente.'
  showToast.value = true
}

const evalDocCompletadas = computed(() =>
  alumno.evaluacionesDocentes.filter(e => e.estado === 'completada').length
)

// ── Eval Institucional ─────────────────────────────────────────────────────
const criteriosInst = [
  'Infraestructura y recursos físicos',
  'Atención administrativa',
  'Acceso a biblioteca y materiales',
  'Comunicación institucional',
]

const showEvalInstModal = ref(false)
const currentCentro = ref<{ centroId: string; centroBombre: string } | null>(null)
const evalInstScores = ref<Record<string, number>>({})
const evalInstComentario = ref('')

function openEvalInst(centroId: string): void {
  const centro = alumno.evaluacionesInstitucionales.find(c => c.centroId === centroId)
  if (!centro) return
  currentCentro.value = { centroId: centro.centroId, centroBombre: centro.centroBombre }
  evalInstScores.value = {}
  evalInstComentario.value = ''
  showEvalInstModal.value = true
}

function saveEvalInst(): void {
  if (!currentCentro.value) return
  alumno.guardarEvaluacionInstitucional(currentCentro.value.centroId, evalInstScores.value, evalInstComentario.value)
  showEvalInstModal.value = false
  toastMsg.value = 'Evaluación institucional guardada.'
  showToast.value = true
}

const evalInstCompletadas = computed(() =>
  alumno.evaluacionesInstitucionales.filter(e => e.estado === 'completada').length
)

// ── Informes ───────────────────────────────────────────────────────────────
const filtros = ref({ centro: '', ciclo: '', carrera: '', especialidad: '', grupo: '', docente: '' })
const showInformeModal = ref(false)

const cicloOpts: SelectOption[] = [
  { value: '2025', label: '2025' },
  { value: '2024', label: '2024' },
  { value: '2023', label: '2023' },
]
const centroOpts: SelectOption[] = [{ value: 'IINN', label: 'IINN - Institutos Normales "María Stagnero de Munar" y "Joaquín R. Sánchez"' }]
const carreraOpts: SelectOption[] = [{ value: 'magisterio', label: '01 - Magisterio' }]
const especialidadOpts: SelectOption[] = [{ value: 'primaria', label: 'Maestro de Educación Primaria' }]
const docenteOpts: SelectOption[] = alumno.docentes.map(d => ({ value: d.id, label: d.nombre }))

function generarInforme(): void {
  alumno.agregarInforme({ ...filtros.value })
  showInformeModal.value = true
}

const informeResultados = [
  { criterio: 'Puntualidad y asistencia', promedio: 4.2 },
  { criterio: 'Claridad expositiva', promedio: 3.8 },
  { criterio: 'Dominio del contenido', promedio: 4.5 },
  { criterio: 'Trato con el estudiante', promedio: 4.1 },
  { criterio: 'Infraestructura y recursos', promedio: 3.5 },
  { criterio: 'Atención administrativa', promedio: 3.9 },
]

const informesColumns: TableColumn[] = [
  { key: 'fecha', label: 'Fecha' },
  { key: 'filtros', label: 'Filtros aplicados' },
  { key: 'acciones', label: 'Acciones' },
]

const informesRows = computed(() =>
  alumno.informesGenerados.map(i => ({
    ...i,
    filtros: Object.entries(i.filtros).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join(' | '),
  }))
)

// ── Toast ──────────────────────────────────────────────────────────────────
const showToast = ref(false)
const toastMsg = ref('')
</script>

<template>
  <AppShell>
    <div :class="['max-w-5xl mx-auto', visible ? 'page-enter' : 'opacity-0']">
      <div :class="['bg-white rounded-[8px] border border-border px-6 py-5 mb-5', visible ? 'slide-down' : 'opacity-0']">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <p class="text-xs uppercase tracking-widest text-primary font-semibold mb-1">Seguimiento de calidad</p>
            <h1 class="text-xl font-bold text-gray-900">Evaluaciones</h1>
            <p class="text-sm text-gray-500 mt-1">Completa tus evaluaciones pendientes y revisa informes generados.</p>
          </div>
          <div class="grid grid-cols-3 gap-2 lg:min-w-[360px]">
            <div class="rounded-lg bg-blue-50 px-3 py-2">
              <p class="text-[11px] text-blue-500 font-medium">Docentes</p>
              <p class="text-sm font-semibold text-blue-900">{{ evalDocCompletadas }}/{{ alumno.evaluacionesDocentes.length }}</p>
            </div>
            <div class="rounded-lg bg-green-50 px-3 py-2">
              <p class="text-[11px] text-green-600 font-medium">Centros</p>
              <p class="text-sm font-semibold text-green-900">{{ evalInstCompletadas }}/{{ alumno.evaluacionesInstitucionales.length }}</p>
            </div>
            <div class="rounded-lg bg-yellow-50 px-3 py-2">
              <p class="text-[11px] text-yellow-600 font-medium">Pendientes</p>
              <p class="text-sm font-semibold text-yellow-900">{{ alumno.evalPendientesCount }}</p>
            </div>
          </div>
        </div>
      </div>

      <BaseTabs :tabs="tabs" v-model="activeTab">
        <template #default="{ active }">

          <!-- TAB: Mis Evaluaciones -->
          <div v-if="active === 'mis-evaluaciones'" class="flex flex-col gap-8">

            <!-- Sección A: Docentes -->
            <section :class="visible ? 'card-enter' : 'opacity-0'">
              <div class="flex items-center justify-between mb-3">
                <div>
                  <h2 class="text-base font-semibold text-gray-900">Evaluación de la Docencia</h2>
                  <p class="text-sm text-gray-500 mt-0.5">Debe realizar una evaluación por cada docente asociado a los cursos que asiste en el presente año.</p>
                </div>
              </div>

              <ProgressBar
                :current="evalDocCompletadas"
                :total="alumno.evaluacionesDocentes.length"
                :label="`${evalDocCompletadas} de ${alumno.evaluacionesDocentes.length} evaluaciones completadas`"
              />

              <div class="mt-4 bg-white rounded-[8px] border border-border overflow-hidden">
                <div
                  v-for="(evalDoc, idx) in alumno.evaluacionesDocentes"
                  :key="evalDoc.docenteId"
                  :class="[
                    'flex items-center justify-between px-5 py-3.5',
                    idx > 0 ? 'border-t border-border' : '',
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]',
                  ]"
                >
                  <div>
                    <p class="text-sm font-medium text-gray-900">
                      {{ alumno.docentes.find(d => d.id === evalDoc.docenteId)?.nombre }}
                    </p>
                    <p class="text-xs text-gray-400">
                      {{ alumno.docentes.find(d => d.id === evalDoc.docenteId)?.materia }}
                    </p>
                  </div>
                  <div class="flex items-center gap-3">
                    <StatusBadge :status="evalDoc.estado" />
                    <BaseButton
                      v-if="evalDoc.estado === 'pendiente'"
                      size="sm"
                      variant="primary"
                      @click="openEvalDoc(evalDoc.docenteId)"
                    >
                      Evaluar
                    </BaseButton>
                    <span v-else class="text-xs text-gray-400 italic">Completada</span>
                  </div>
                </div>
              </div>
            </section>

            <!-- Sección B: Institucional -->
            <section :class="visible ? 'card-enter' : 'opacity-0'">
              <div class="mb-3">
                <h2 class="text-base font-semibold text-gray-900">Evaluación Institucional</h2>
                <p class="text-sm text-gray-500 mt-0.5">Debe realizar una evaluación por cada centro en donde esté cursando.</p>
              </div>

              <ProgressBar
                :current="evalInstCompletadas"
                :total="alumno.evaluacionesInstitucionales.length"
                :label="`${evalInstCompletadas} de ${alumno.evaluacionesInstitucionales.length} centros evaluados`"
              />

              <div class="mt-4 bg-white rounded-[8px] border border-border overflow-hidden">
                <div
                  v-for="(evalInst, idx) in alumno.evaluacionesInstitucionales"
                  :key="evalInst.centroId"
                  :class="[
                    'flex items-center justify-between px-5 py-3.5',
                    idx > 0 ? 'border-t border-border' : '',
                  ]"
                >
                  <div>
                    <p class="text-sm font-medium text-gray-900">{{ evalInst.centroBombre }}</p>
                  </div>
                  <div class="flex items-center gap-3">
                    <StatusBadge :status="evalInst.estado" />
                    <BaseButton
                      v-if="evalInst.estado === 'pendiente'"
                      size="sm"
                      variant="primary"
                      @click="openEvalInst(evalInst.centroId)"
                    >
                      Evaluar
                    </BaseButton>
                    <span v-else class="text-xs text-gray-400 italic">Completada</span>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <!-- TAB: Informes -->
          <div v-else-if="active === 'informes'" class="flex flex-col gap-6">
            <div class="bg-white rounded-[8px] border border-border p-6">
              <h2 class="text-sm font-semibold text-gray-900 mb-4">Filtros para generar informe</h2>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-5">
                <BaseSelect label="Centro" :options="centroOpts" v-model="filtros.centro" placeholder="Todos" />
                <BaseSelect label="Ciclo Lectivo" :options="cicloOpts" v-model="filtros.ciclo" placeholder="Todos" />
                <BaseSelect label="Carrera" :options="carreraOpts" v-model="filtros.carrera" placeholder="Todas" />
                <BaseSelect label="Especialidad" :options="especialidadOpts" v-model="filtros.especialidad" placeholder="Todas" />
                <BaseSelect label="Docente" :options="docenteOpts" v-model="filtros.docente" placeholder="Todos" />
              </div>
              <BaseButton variant="primary" @click="generarInforme">Generar Informe</BaseButton>
            </div>

            <div>
              <h2 class="text-sm font-semibold text-gray-900 mb-3">Historial de informes</h2>
              <DataTable :columns="informesColumns" :rows="informesRows as Record<string, unknown>[]" empty-message="No hay informes generados.">
                <template #cell-acciones>
                  <BaseButton size="sm" variant="ghost">Ver</BaseButton>
                </template>
              </DataTable>
            </div>
          </div>

        </template>
      </BaseTabs>
    </div>

    <!-- Modal Eval Docente -->
    <BaseModal v-model="showEvalDocModal" title="Evaluación Docente" size="md">
      <div class="flex flex-col gap-5" v-if="currentDocente">
        <div class="bg-blue-50 rounded-lg px-4 py-3">
          <p class="font-medium text-primary">{{ currentDocente.nombre }}</p>
          <p class="text-sm text-gray-500">{{ currentDocente.materia }}</p>
        </div>
        <LikertScale :criterios="criteriosDocente" v-model="evalDocScores" />
        <BaseTextarea
          label="Comentarios adicionales (opcional)"
          placeholder="Escribe aquí tus comentarios..."
          v-model="evalDocComentario"
          :rows="3"
        />
      </div>
      <template #footer>
        <BaseButton variant="ghost" @click="showEvalDocModal = false">Cancelar</BaseButton>
        <BaseButton variant="primary" @click="saveEvalDoc">Guardar evaluación</BaseButton>
      </template>
    </BaseModal>

    <!-- Modal Eval Institucional -->
    <BaseModal v-model="showEvalInstModal" title="Evaluación Institucional" size="md">
      <div class="flex flex-col gap-5" v-if="currentCentro">
        <div class="bg-blue-50 rounded-lg px-4 py-3">
          <p class="font-medium text-primary">{{ currentCentro.centroBombre }}</p>
        </div>
        <LikertScale :criterios="criteriosInst" v-model="evalInstScores" />
        <BaseTextarea
          label="Comentarios adicionales (opcional)"
          placeholder="Escribe aquí tus comentarios..."
          v-model="evalInstComentario"
          :rows="3"
        />
      </div>
      <template #footer>
        <BaseButton variant="ghost" @click="showEvalInstModal = false">Cancelar</BaseButton>
        <BaseButton variant="primary" @click="saveEvalInst">Guardar evaluación</BaseButton>
      </template>
    </BaseModal>

    <!-- Modal Informe -->
    <BaseModal v-model="showInformeModal" title="Informe Generado" size="lg">
      <div class="flex flex-col gap-5">
        <div class="bg-gray-50 rounded-lg p-4">
          <p class="text-sm font-semibold text-gray-700 mb-2">Filtros aplicados</p>
          <div class="flex flex-wrap gap-2">
            <template v-for="(val, key) in filtros" :key="key">
              <span v-if="val" class="text-xs bg-white border border-border rounded px-2 py-0.5 text-gray-600">
                {{ key }}: {{ val }}
              </span>
            </template>
            <span v-if="!Object.values(filtros).some(v => v)" class="text-xs text-gray-400">Todos los registros</span>
          </div>
        </div>

        <div>
          <p class="text-sm font-semibold text-gray-700 mb-3">Evaluación Docencia — Resultados</p>
          <div class="flex flex-col gap-2">
            <div v-for="item in informeResultados.slice(0,4)" :key="item.criterio" class="flex items-center gap-3">
              <span class="text-sm text-gray-600 w-52 flex-shrink-0">{{ item.criterio }}</span>
              <div class="flex-1 bg-gray-100 rounded-full h-2">
                <div class="bg-primary h-2 rounded-full" :style="{ width: `${(item.promedio/5)*100}%` }" />
              </div>
              <span class="text-sm font-semibold text-gray-700 w-8 text-right">{{ item.promedio }}</span>
            </div>
          </div>
        </div>

        <div>
          <p class="text-sm font-semibold text-gray-700 mb-3">Evaluación Institucional — Resultados</p>
          <div class="flex flex-col gap-2">
            <div v-for="item in informeResultados.slice(4)" :key="item.criterio" class="flex items-center gap-3">
              <span class="text-sm text-gray-600 w-52 flex-shrink-0">{{ item.criterio }}</span>
              <div class="flex-1 bg-gray-100 rounded-full h-2">
                <div class="bg-secondary h-2 rounded-full" :style="{ width: `${(item.promedio/5)*100}%` }" />
              </div>
              <span class="text-sm font-semibold text-gray-700 w-8 text-right">{{ item.promedio }}</span>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <BaseButton variant="ghost" @click="showInformeModal = false">Cerrar</BaseButton>
        <BaseButton variant="secondary" @click="() => { toastMsg = 'Descarga simulada.'; showToast = true }">
          Descargar PDF
        </BaseButton>
      </template>
    </BaseModal>

    <ToastNotif v-model="showToast" :message="toastMsg" type="success" />
  </AppShell>
</template>
