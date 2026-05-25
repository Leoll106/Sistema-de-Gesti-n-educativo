<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import BaseButton from '@/components/ui/BaseButton.vue'
import logoCFE from '@/assets/photos/cfe-logo.svg'

const router = useRouter()
const auth = useAuthStore()

const cedula = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const mounted = ref(false)
const showPassword = ref(false)

onMounted(() => {
  setTimeout(() => { mounted.value = true }, 50)
})

function validateCedula(v: string): boolean {
  return /^\d{7,}$/.test(v)
}

async function handleLogin(): Promise<void> {
  error.value = ''
  if (!validateCedula(cedula.value)) {
    error.value = 'La cédula debe contener al menos 7 dígitos numéricos.'
    return
  }
  if (!password.value) {
    error.value = 'Ingrese su contraseña.'
    return
  }
  loading.value = true
  await new Promise(r => setTimeout(r, 700))
  const ok = auth.login(cedula.value, password.value)
  loading.value = false
  if (ok) {
    router.push('/')
  } else {
    error.value = 'Cédula o contraseña incorrectos. Verifique sus datos.'
  }
}

function onCedulaInput(e: Event): void {
  cedula.value = (e.target as HTMLInputElement).value.replace(/\D/g, '')
}
</script>

<template>
  <div class="min-h-screen relative overflow-hidden flex items-center justify-center bg-[#001F5B]">

    <!-- ── Fondo animado con capas ─────────────────────────────────────── -->
    <div class="absolute inset-0 bg-gradient-to-br from-[#001233] via-[#002A7A] to-[#003DA5]" />

    <!-- Malla de puntos SVG -->
    <svg class="absolute inset-0 w-full h-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="white"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dots)"/>
    </svg>

    <!-- Orbes de luz de fondo -->
    <div class="absolute top-[-10%] left-[-5%] w-[520px] h-[520px] rounded-full bg-[#003DA5] opacity-30 blur-[90px] animate-pulse-slow" />
    <div class="absolute bottom-[-15%] right-[-5%] w-[480px] h-[480px] rounded-full bg-[#00A651] opacity-15 blur-[100px] animate-pulse-slower" />
    <div class="absolute top-[40%] right-[20%] w-[280px] h-[280px] rounded-full bg-[#0055CC] opacity-20 blur-[70px] animate-pulse-slow" />

    <!-- Formas geométricas flotantes -->
    <!-- Hexágono grande derecha -->
    <div class="absolute top-16 right-12 opacity-10 animate-float-slow">
      <svg width="180" height="200" viewBox="0 0 180 200" fill="none">
        <polygon points="90,4 172,49 172,151 90,196 8,151 8,49" stroke="white" stroke-width="1.5" fill="none"/>
        <polygon points="90,24 152,59 152,141 90,176 28,141 28,59" stroke="white" stroke-width="0.7" fill="none" opacity="0.5"/>
      </svg>
    </div>

    <!-- Círculo con líneas top-left -->
    <div class="absolute top-32 left-10 opacity-10 animate-float-medium">
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="56" stroke="white" stroke-width="1.5"/>
        <circle cx="60" cy="60" r="40" stroke="white" stroke-width="0.7" opacity="0.6"/>
        <line x1="60" y1="4" x2="60" y2="116" stroke="white" stroke-width="0.7" opacity="0.4"/>
        <line x1="4" y1="60" x2="116" y2="60" stroke="white" stroke-width="0.7" opacity="0.4"/>
      </svg>
    </div>

    <!-- Cuadrado rotado bottom-left -->
    <div class="absolute bottom-24 left-16 opacity-10 animate-float-reverse">
      <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
        <rect x="10" y="10" width="80" height="80" stroke="white" stroke-width="1.5" transform="rotate(20 50 50)"/>
        <rect x="22" y="22" width="56" height="56" stroke="white" stroke-width="0.7" transform="rotate(20 50 50)" opacity="0.5"/>
      </svg>
    </div>

    <!-- Triángulo bottom-right -->
    <div class="absolute bottom-16 right-24 opacity-8 animate-float-medium">
      <svg width="140" height="120" viewBox="0 0 140 120" fill="none">
        <polygon points="70,6 134,114 6,114" stroke="white" stroke-width="1.5" fill="none"/>
        <polygon points="70,30 110,100 30,100" stroke="white" stroke-width="0.7" fill="none" opacity="0.5"/>
      </svg>
    </div>

    <!-- Líneas diagonales decorativas -->
    <div class="absolute inset-0 overflow-hidden opacity-[0.04]">
      <div class="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent" />
      <div class="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent" />
    </div>

    <!-- Partículas pequeñas -->
    <div class="absolute top-1/4 left-1/3 w-1.5 h-1.5 rounded-full bg-white opacity-40 animate-ping-slow" />
    <div class="absolute top-3/4 left-1/5 w-1 h-1 rounded-full bg-[#00A651] opacity-60 animate-ping-slower" />
    <div class="absolute top-1/2 right-1/4 w-1 h-1 rounded-full bg-white opacity-30 animate-ping-slow" style="animation-delay: 1.5s" />
    <div class="absolute top-1/6 right-1/3 w-1.5 h-1.5 rounded-full bg-[#00A651] opacity-40 animate-ping-slower" style="animation-delay: 0.8s" />

    <!-- ── Panel principal ─────────────────────────────────────────────── -->
    <div class="relative z-10 w-full max-w-[900px] mx-4 flex rounded-2xl overflow-hidden shadow-2xl"
         :class="mounted ? 'animate-panel-in' : 'opacity-0 translate-y-8'">

      <!-- Panel izquierdo — identidad institucional -->
      <div class="hidden md:flex flex-col justify-between w-[400px] flex-shrink-0 bg-white/5 backdrop-blur-md border-r border-white/10 p-10">

        <!-- Logo + nombre -->
        <div :class="mounted ? 'animate-slide-in-left delay-100' : 'opacity-0'">
          <div class="inline-flex bg-white rounded-lg px-4 py-3 mb-6 shadow-lg shadow-black/10">
            <img
              :src="logoCFE"
              alt="CFE"
              class="h-9 w-auto"
              draggable="false"
            />
          </div>
          <div class="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5">
            <div class="w-2 h-2 rounded-full bg-[#00A651]"></div>
            <span class="text-white/80 text-xs font-medium">CFE — Formación en Educación</span>
          </div>
        </div>

        <!-- Timeline institucional -->
        <div class="flex flex-col gap-0" :class="mounted ? 'animate-slide-in-left delay-200' : 'opacity-0'">
          <p class="text-white/40 text-xs uppercase tracking-widest mb-4">Sistema SGE-CFE</p>

          <div class="relative pl-5">
            <!-- Línea vertical -->
            <div class="absolute left-[7px] top-0 bottom-0 w-px bg-gradient-to-b from-[#00A651] via-white/20 to-transparent" />

            <div class="flex flex-col gap-5">
              <div v-for="(item, i) in [
                { label: 'Inscripciones', desc: 'Reinscripción y preinscripción', icon: '📋' },
                { label: 'Evaluaciones', desc: 'Docentes e institucional', icon: '✅' },
                { label: 'Becas', desc: 'Solicitudes y seguimiento', icon: '🎓' },
                { label: 'Mi Perfil', desc: 'Legajo y solicitudes', icon: '👤' },
              ]" :key="i"
                class="flex items-start gap-3"
                :style="`animation-delay: ${200 + i * 80}ms`"
                :class="mounted ? 'animate-fade-in' : 'opacity-0'"
              >
                <div class="w-3.5 h-3.5 rounded-full bg-[#003DA5] border-2 border-[#00A651] flex-shrink-0 mt-0.5 -ml-[3px] relative z-10" />
                <div>
                  <p class="text-white/90 text-sm font-medium leading-tight">{{ item.label }}</p>
                  <p class="text-white/40 text-xs">{{ item.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer izquierdo -->
        <div :class="mounted ? 'animate-fade-in delay-500' : 'opacity-0'">
          <p class="text-white/25 text-xs">© {{ new Date().getFullYear() }} CFE Uruguay</p>
          <p class="text-white/20 text-xs">SGE-CFE v2026</p>
        </div>
      </div>

      <!-- Panel derecho — formulario -->
      <div class="flex-1 bg-white flex flex-col justify-center p-8 md:p-12"
           :class="mounted ? 'animate-slide-in-right delay-150' : 'opacity-0'">

        <!-- Header móvil (solo visible en pequeño) -->
        <div class="md:hidden text-center mb-8">
          <div class="inline-flex items-center justify-center bg-white rounded-lg shadow px-4 py-3 mb-3">
            <img
              :src="logoCFE"
              alt="CFE"
              class="h-8 w-auto"
              draggable="false"
            />
          </div>
          <p class="text-xs text-gray-400 uppercase tracking-widest">CFE · Consejo de Formación de Educación</p>
        </div>

        <!-- Título formulario -->
        <div class="mb-8" :class="mounted ? 'animate-fade-in delay-250' : 'opacity-0'">
          <h2 class="text-2xl font-bold text-gray-900 mb-1">Bienvenido</h2>
          <p class="text-gray-400 text-sm">Ingresá con tu cédula de identidad para acceder al sistema.</p>
          <p class="text-gray-400 text-sm">Usuario: 22243234   -   Password: cfe2026</p>
        </div>

        <!-- Formulario -->
        <form @submit.prevent="handleLogin" novalidate class="flex flex-col gap-5">

          <!-- Campo cédula -->
          <div :class="mounted ? 'animate-fade-in delay-300' : 'opacity-0'">
            <label class="block text-sm font-medium text-gray-700 mb-1.5">Número de cédula</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <svg class="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c0 1.306.835 2.417 2 2.83"/>
                </svg>
              </div>
              <input
                :value="cedula"
                @input="onCedulaInput"
                type="text"
                inputmode="numeric"
                placeholder="Ej: 54327671"
                autocomplete="username"
                class="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200 bg-gray-50 focus:bg-white"
              />
            </div>
          </div>

          <!-- Campo contraseña -->
          <div :class="mounted ? 'animate-fade-in delay-350' : 'opacity-0'">
            <label class="block text-sm font-medium text-gray-700 mb-1.5">Contraseña</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <svg class="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                </svg>
              </div>
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Ingrese su contraseña"
                autocomplete="current-password"
                class="w-full pl-10 pr-11 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200 bg-gray-50 focus:bg-white"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                :aria-label="showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'"
              >
                <svg v-if="!showPassword" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Error -->
          <Transition name="error-slide">
            <div
              v-if="error"
              class="flex items-start gap-2.5 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-danger"
              role="alert"
            >
              <svg class="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
              </svg>
              <span>{{ error }}</span>
            </div>
          </Transition>

          <!-- Botón submit -->
          <div :class="mounted ? 'animate-fade-in delay-400' : 'opacity-0'">
            <button
              type="submit"
              :disabled="loading"
              class="relative w-full py-3 px-4 rounded-xl font-semibold text-sm text-white transition-all duration-200 overflow-hidden
                     bg-gradient-to-r from-[#003DA5] to-[#0055CC]
                     hover:from-[#002A7A] hover:to-[#003DA5]
                     focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2
                     disabled:opacity-70 disabled:cursor-not-allowed
                     shadow-md hover:shadow-lg active:scale-[0.99]"
            >
              <span v-if="!loading" class="flex items-center justify-center gap-2">
                Ingresar al sistema
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                </svg>
              </span>
              <span v-else class="flex items-center justify-center gap-2">
                <svg class="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Verificando...
              </span>
              <!-- Shimmer effect on hover -->
              <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />
            </button>
          </div>

        </form>

        <!-- Footer -->
        <div class="mt-8 pt-6 border-t border-gray-100" :class="mounted ? 'animate-fade-in delay-500' : 'opacity-0'">
          <div class="flex items-center gap-2 justify-center">
            <div class="w-1.5 h-1.5 rounded-full bg-[#00A651] animate-pulse" />
            <p class="text-xs text-gray-400">Sistema seguro · Acceso restringido a estudiantes CFE</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ── Animaciones de entrada ─────────────────────────────── */
@keyframes panelIn {
  from { opacity: 0; transform: translateY(24px) scale(0.98); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-20px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes slideInRight {
  from { opacity: 0; transform: translateX(20px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── Formas flotantes ───────────────────────────────────── */
@keyframes floatSlow {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33%  { transform: translateY(-18px) rotate(3deg); }
  66%  { transform: translateY(-8px) rotate(-2deg); }
}
@keyframes floatMedium {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50%  { transform: translateY(-22px) rotate(-4deg); }
}
@keyframes floatReverse {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  40%  { transform: translateY(16px) rotate(5deg); }
  80%  { transform: translateY(6px) rotate(-3deg); }
}

/* ── Pulsos de orbes ────────────────────────────────────── */
@keyframes pulseSlow {
  0%, 100% { opacity: 0.25; transform: scale(1); }
  50%  { opacity: 0.35; transform: scale(1.05); }
}
@keyframes pulseSlower {
  0%, 100% { opacity: 0.12; transform: scale(1); }
  50%  { opacity: 0.22; transform: scale(1.08); }
}

/* ── Partículas ping ────────────────────────────────────── */
@keyframes pingSlow {
  0%, 100% { opacity: 0; transform: scale(0.8); }
  50%  { opacity: 0.6; transform: scale(1.4); }
}
@keyframes pingSlower {
  0%, 100% { opacity: 0; transform: scale(0.8); }
  50%  { opacity: 0.5; transform: scale(1.6); }
}

/* ── Error slide ────────────────────────────────────────── */
.error-slide-enter-active { transition: all 0.25s ease; }
.error-slide-leave-active { transition: all 0.2s ease; }
.error-slide-enter-from   { opacity: 0; transform: translateY(-6px); }
.error-slide-leave-to     { opacity: 0; transform: translateY(-4px); }

/* ── Clases utilitarias ─────────────────────────────────── */
.animate-panel-in {
  animation: panelIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.animate-slide-in-left {
  animation: slideInLeft 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.animate-slide-in-right {
  animation: slideInRight 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.animate-fade-in {
  animation: fadeIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.animate-float-slow  { animation: floatSlow   8s ease-in-out infinite; }
.animate-float-medium { animation: floatMedium 6s ease-in-out infinite; }
.animate-float-reverse { animation: floatReverse 9s ease-in-out infinite; }
.animate-pulse-slow  { animation: pulseSlow   5s ease-in-out infinite; }
.animate-pulse-slower { animation: pulseSlower 7s ease-in-out infinite; }
.animate-ping-slow   { animation: pingSlow    3s ease-in-out infinite; }
.animate-ping-slower  { animation: pingSlower  4.5s ease-in-out infinite; }

/* Delays */
.delay-100 { animation-delay: 100ms; }
.delay-150 { animation-delay: 150ms; }
.delay-200 { animation-delay: 200ms; }
.delay-250 { animation-delay: 250ms; }
.delay-300 { animation-delay: 300ms; }
.delay-350 { animation-delay: 350ms; }
.delay-400 { animation-delay: 400ms; }
.delay-500 { animation-delay: 500ms; }
</style>
