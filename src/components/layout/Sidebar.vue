<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const emit = defineEmits<{ close: [] }>()

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const navItems = [
  {
    to: '/inscripciones',
    label: 'Inscripciones',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>`,
  },
  {
    to: '/evaluaciones',
    label: 'Evaluaciones',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>`,
  },
  {
    to: '/becas',
    label: 'Becas',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>`,
  },
  {
    to: '/perfil',
    label: 'Mi Perfil',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>`,
  },
]

function navigate(to: string): void {
  router.push(to)
  emit('close')   // cierra drawer en mobile al navegar
}

function logout(): void {
  auth.logout()
  router.push('/login')
}

function isActive(to: string): boolean {
  return route.path === to
}
</script>

<template>
  <aside class="flex flex-col w-64 h-full min-h-screen bg-sidebar text-white flex-shrink-0 shadow-xl md:shadow-none">

    <!-- Header sidebar: avatar + nombre -->
    <div class="px-5 py-5 border-b border-white/10 flex items-center gap-3">
      <div class="w-10 h-10 rounded-full bg-primary border-2 border-white/20 flex items-center justify-center text-white font-bold text-base flex-shrink-0">
        {{ auth.user?.nombre?.charAt(0) ?? 'A' }}
      </div>
      <div class="min-w-0">
        <p class="text-sm font-semibold truncate leading-tight">
          {{ auth.user?.nombre?.split(' ').slice(0, 2).join(' ') }}
        </p>
        <p class="text-xs text-white/50 truncate">{{ auth.user?.carrera?.split(' - ')[1] ?? auth.user?.carrera }}</p>
      </div>
    </div>

    <!-- Nav -->
    <nav class="flex-1 px-2.5 py-4 flex flex-col gap-0.5" role="navigation" aria-label="Menú principal">

      <!-- Inicio -->
      <button
        @click="navigate('/')"
        :class="[
          'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left',
          route.path === '/'
            ? 'bg-primary border-l-[3px] border-secondary text-white'
            : 'text-white/70 hover:bg-white/10 hover:text-white',
        ]"
      >
        <svg class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
        </svg>
        Inicio
      </button>

      <!-- Separador -->
      <div class="mx-3 my-2 border-t border-white/10" />

      <button
        v-for="item in navItems"
        :key="item.to"
        @click="navigate(item.to)"
        :class="[
          'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left',
          isActive(item.to)
            ? 'bg-primary border-l-[3px] border-secondary text-white'
            : 'text-white/70 hover:bg-white/10 hover:text-white',
        ]"
      >
        <svg class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" v-html="item.icon" />
        {{ item.label }}
      </button>
    </nav>

    <!-- Footer: versión + logout -->
    <div class="px-2.5 pb-4 pt-2 border-t border-white/10 flex flex-col gap-1">
      <p class="px-3 text-xs text-white/25 mb-1">SGE-CFE v2026</p>
      <button
        @click="logout"
        class="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-white/60 hover:bg-red-500/20 hover:text-red-300 transition-all"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
        </svg>
        Cerrar sesión
      </button>
    </div>
  </aside>
</template>
