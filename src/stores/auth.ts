import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { AlumnoProfile } from '@/types'

const AUTH_STORAGE_KEY = 'sge-cfe-auth'

const MOCK_USER: AlumnoProfile = {
  cedula: '22243234',
  nombre: 'Andrea Florencia Rodríguez Garcia',
  carrera: '01 - Magisterio',
  especialidad: 'Maestro de Educación Primaria',
  centro: "IINN - Institutos Normales 'María Stagnero de Munar' y 'Joaquín R. Sánchez'",
  año: 3,
  modalidad: 'Presencial',
  turno: 'Matutino',
  email: 'andrearodriguez@gmail.com',
  telefono: '26061808',
  celular: '094622541',
  direccion: 'Av. 7 Garibaldi, Paso Carrasco',
}

export const useAuthStore = defineStore('auth', () => {
  const storedSession = localStorage.getItem(AUTH_STORAGE_KEY)
  const hasStoredSession = storedSession === MOCK_USER.cedula
  const user = ref<AlumnoProfile | null>(hasStoredSession ? { ...MOCK_USER } : null)
  const isAuthenticated = ref(hasStoredSession)

  function login(cedula: string, password: string): boolean {
    if (cedula === '22243234' && password === 'cfe2026') {
      user.value = { ...MOCK_USER }
      isAuthenticated.value = true
      localStorage.setItem(AUTH_STORAGE_KEY, cedula)
      return true
    }
    return false
  }

  function logout(): void {
    user.value = null
    isAuthenticated.value = false
    localStorage.removeItem(AUTH_STORAGE_KEY)
  }

  return { user, isAuthenticated, login, logout }
})
