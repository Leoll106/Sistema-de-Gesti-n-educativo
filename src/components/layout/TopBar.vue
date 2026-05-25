<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useAlumnoStore } from '@/stores/alumno'
import { useAuthStore } from '@/stores/auth'
import logoCFE from '@/assets/photos/cfe-logo.svg'

const route = useRoute()
const router = useRouter()
const alumno = useAlumnoStore()
const auth = useAuthStore()

const props = defineProps<{
  sidebarOpen?: boolean
}>()

const emit = defineEmits<{
  'toggle-sidebar': []
}>()

const routeNames: Record<string, string> = {
  '/': 'Inicio',
  '/inscripciones': 'Inscripciones',
  '/evaluaciones': 'Evaluaciones',
  '/becas': 'Becas',
  '/perfil': 'Mi Perfil',
}

function goHome(): void {
  if (auth.isAuthenticated) router.push('/')
}
</script>

<template>
  <header class="h-14 bg-white border-b border-border flex items-center justify-between px-4 md:px-6 flex-shrink-0 z-20 relative">

    <!-- Izquierda -->
    <div class="flex items-center gap-3">

      <!-- Botón hamburguesa — solo mobile -->
      <button
        @click="emit('toggle-sidebar')"
        class="md:hidden flex items-center justify-center w-9 h-9 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30"
        :aria-label="sidebarOpen ? 'Cerrar menú' : 'Abrir menú'"
        :aria-expanded="sidebarOpen"
      >
        <!-- Hamburguesa → X animado -->
        <svg class="w-5 h-5 transition-all duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <template v-if="!sidebarOpen">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
          </template>
          <template v-else>
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
          </template>
        </svg>
      </button>

      <!-- Logo CFE -->
      <button
        @click="goHome"
        class="flex-shrink-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 hover:opacity-75 transition-opacity"
        title="Ir al inicio"
        aria-label="Logo CFE — Ir al inicio"
      >
        <img
          :src="logoCFE"
          alt="CFE"
          class="h-8 w-auto"
          draggable="false"
        />
      </button>

      <!-- Breadcrumb — oculto en móvil pequeño -->
      <div class="hidden sm:flex items-center gap-2 text-sm text-gray-400 pl-3 border-l border-border">
        <span class="font-medium text-gray-800 truncate max-w-[160px]">{{ routeNames[route.path] ?? 'Página' }}</span>
      </div>
    </div>

    <!-- Derecha -->
    <div class="flex items-center gap-2 md:gap-4">
      <button
        v-if="alumno.evalPendientesCount > 0"
        @click="router.push('/evaluaciones')"
        class="flex items-center gap-1.5 bg-yellow-50 text-yellow-700 text-xs font-medium px-2.5 py-1.5 rounded-full border border-yellow-200 hover:bg-yellow-100 transition-colors focus:outline-none"
        :title="`${alumno.evalPendientesCount} evaluaciones pendientes`"
      >
        <svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
        </svg>
        <span class="hidden sm:inline">{{ alumno.evalPendientesCount }} pendientes</span>
        <span class="sm:hidden">{{ alumno.evalPendientesCount }}</span>
      </button>

      <span class="text-xs text-gray-400 hidden lg:block">
        {{ new Date().toLocaleDateString('es-UY', { weekday: 'long', day: 'numeric', month: 'long' }) }}
      </span>
    </div>

  </header>
</template>
