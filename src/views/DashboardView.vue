<script setup lang="ts">
import { useRouter } from 'vue-router'
import AppShell from '@/components/layout/AppShell.vue'
import { useAuthStore } from '@/stores/auth'
import { useAlumnoStore } from '@/stores/alumno'
import { usePageAnimation } from '@/composables/usePageAnimation'

const auth = useAuthStore()
const alumno = useAlumnoStore()
const router = useRouter()
const { visible } = usePageAnimation()

const cards = [
  {
    to: '/inscripciones',
    title: 'Inscripciones',
    desc: 'Reinscripciones, preinscripciones e inscripción a exámenes.',
    color: 'bg-blue-50 text-primary',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>`,
  },
  {
    to: '/evaluaciones',
    title: 'Evaluaciones',
    desc: 'Evalúa a tus docentes y al centro educativo.',
    color: 'bg-green-50 text-secondary',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>`,
  },
  {
    to: '/becas',
    title: 'Becas',
    desc: 'Solicita becas socioeconómicas, de desempeño o por distancia.',
    color: 'bg-yellow-50 text-yellow-600',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>`,
  },
  {
    to: '/perfil',
    title: 'Mi Perfil',
    desc: 'Gestiona tus datos, legajo académico y solicitudes.',
    color: 'bg-purple-50 text-purple-600',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>`,
  },
]

const firstName = auth.user?.nombre?.split(' ')[0] ?? 'Estudiante'
</script>

<template>
  <AppShell>
    <div class="max-w-5xl mx-auto flex flex-col gap-6">

      <!-- Alert banner -->
      <div
        v-if="alumno.evalPendientesCount > 0"
        :class="['flex items-center gap-3 bg-yellow-50 border border-yellow-200 rounded-[8px] px-5 py-3.5 text-sm text-yellow-800', visible ? 'slide-down' : 'opacity-0']"
        role="alert"
      >
        <svg class="w-5 h-5 text-yellow-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
        </svg>
        <span>
          Tienes <strong>{{ alumno.evalPendientesCount }} evaluaciones pendientes</strong>.
          <button @click="router.push('/evaluaciones')" class="underline ml-1 font-medium hover:no-underline">Completarlas ahora →</button>
        </span>
      </div>

      <!-- Greeting -->
      <div :class="['bg-white rounded-[8px] shadow-sm border border-border px-6 py-5', visible ? 'card-enter' : 'opacity-0']">
        <div class="flex items-start justify-between gap-4">
          <div>
            <h1 class="text-2xl font-bold text-gray-900 mb-1">Bienvenida, {{ firstName }} 👋</h1>
            <p class="text-gray-500 text-sm">{{ auth.user?.carrera }} · {{ auth.user?.especialidad }}</p>
            <p class="text-gray-400 text-xs mt-0.5">{{ auth.user?.centro }}</p>
          </div>
        </div>
        <div class="flex flex-wrap gap-4 mt-5 pt-5 border-t border-border">
          <div class="flex items-center gap-2 text-sm">
            <span class="w-2 h-2 bg-primary rounded-full"></span>
            <span class="text-gray-500">Año cursando:</span>
            <span class="font-semibold text-gray-900">{{ auth.user?.año }}º año</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <span class="w-2 h-2 bg-secondary rounded-full"></span>
            <span class="text-gray-500">Modalidad:</span>
            <span class="font-semibold text-gray-900">{{ auth.user?.modalidad }}</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <span class="w-2 h-2 bg-warning rounded-full"></span>
            <span class="text-gray-500">Turno:</span>
            <span class="font-semibold text-gray-900">{{ auth.user?.turno }}</span>
          </div>
        </div>
      </div>

      <!-- Cards grid con stagger -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          v-for="(card, i) in cards"
          :key="card.to"
          @click="router.push(card.to)"
          :class="[
            'bg-white rounded-[8px] shadow-sm border border-border p-5 text-left hover:shadow-md hover:border-primary/30 transition-all group',
            visible ? 'card-enter' : 'opacity-0',
          ]"
          :style="visible ? `animation-delay: ${100 + i * 60}ms` : ''"
        >
          <div :class="['w-10 h-10 rounded-lg flex items-center justify-center mb-3', card.color]">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" v-html="card.icon" />
          </div>
          <h3 class="font-semibold text-gray-900 mb-1 group-hover:text-primary transition-colors">{{ card.title }}</h3>
          <p class="text-sm text-gray-400 leading-relaxed">{{ card.desc }}</p>
        </button>
      </div>

      <!-- Materias actuales -->
      <div :class="['bg-white rounded-[8px] shadow-sm border border-border px-6 py-5', visible ? 'card-enter delay-350' : 'opacity-0']">
        <h2 class="text-base font-semibold text-gray-900 mb-4">Materias — {{ auth.user?.año }}º año</h2>
        <div class="flex flex-col divide-y divide-border">
          <div
            v-for="materia in alumno.materiasActuales"
            :key="materia.id"
            class="flex items-center justify-between py-3"
          >
            <div>
              <p class="text-sm font-medium text-gray-900">{{ materia.nombre }}</p>
              <p class="text-xs text-gray-400">{{ materia.docente }}</p>
            </div>
            <span class="text-xs bg-blue-50 text-primary px-2 py-0.5 rounded-full font-medium">En curso</span>
          </div>
        </div>
      </div>
    </div>
  </AppShell>
</template>
