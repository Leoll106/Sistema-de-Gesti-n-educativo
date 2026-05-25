<script setup lang="ts">
import { ref } from 'vue'
import Sidebar from './Sidebar.vue'
import TopBar from './TopBar.vue'

const sidebarOpen = ref(false)

function toggleSidebar(): void {
  sidebarOpen.value = !sidebarOpen.value
}

function closeSidebar(): void {
  sidebarOpen.value = false
}
</script>

<template>
  <div class="flex h-screen overflow-hidden bg-bg font-sans">

    <!-- ── Overlay mobile (tap para cerrar) ──────────────────────────── -->
    <Transition name="overlay">
      <div
        v-if="sidebarOpen"
        class="fixed inset-0 z-30 bg-black/50 md:hidden"
        @click="closeSidebar"
        aria-hidden="true"
      />
    </Transition>

    <!-- ── Sidebar: fijo en desktop, drawer en mobile ─────────────────── -->
    <div
      :class="[
        'fixed inset-y-0 left-0 z-40 md:relative md:z-auto md:flex md:flex-shrink-0',
        'transition-transform duration-300 ease-in-out',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
      ]"
    >
      <Sidebar @close="closeSidebar" />
    </div>

    <!-- ── Contenido principal ────────────────────────────────────────── -->
    <div class="flex flex-col flex-1 min-w-0 overflow-hidden">
      <TopBar @toggle-sidebar="toggleSidebar" :sidebar-open="sidebarOpen" />
      <main class="flex-1 overflow-y-auto p-4 md:p-6">
        <slot />
      </main>
    </div>

  </div>
</template>

<style scoped>
.overlay-enter-active, .overlay-leave-active { transition: opacity 0.25s ease; }
.overlay-enter-from, .overlay-leave-to { opacity: 0; }
</style>
