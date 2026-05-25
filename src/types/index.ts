// ─── Alumno ────────────────────────────────────────────────────────────────
export interface AlumnoProfile {
  cedula: string
  nombre: string
  carrera: string
  especialidad: string
  centro: string
  año: number
  modalidad: string
  turno: string
  email: string
  telefono: string
  celular: string
  direccion?: string
}

// ─── Materia ───────────────────────────────────────────────────────────────
export interface Materia {
  id: string
  nombre: string
  docente: string
  año: number
  calificacion?: number
  fechaExamen?: string
  instancia?: '1ra' | '2da'
  aprobada: boolean
}

// ─── Docente ───────────────────────────────────────────────────────────────
export interface Docente {
  id: string
  nombre: string
  materia: string
}

// ─── Evaluación ────────────────────────────────────────────────────────────
export type EvalEstado = 'pendiente' | 'completada'

export interface EvaluacionDocente {
  docenteId: string
  estado: EvalEstado
  scores?: Record<string, number>
  comentarios?: string
}

export interface EvaluacionInstitucional {
  centroId: string
  centroBombre: string
  estado: EvalEstado
  scores?: Record<string, number>
  comentarios?: string
}

// ─── Solicitudes ───────────────────────────────────────────────────────────
export type SolicitudEstado = 'pendiente' | 'aprobada' | 'rechazada' | 'revision'
export type SolicitudTipo = 'reactivacion' | 'cambio_plan' | 'pase' | 'egreso' | 'revalida' | 'cambio_turno'

export interface Solicitud {
  id: string
  tipo: SolicitudTipo
  fecha: string
  estado: SolicitudEstado
  observaciones?: string
}

// ─── Reinscripción ─────────────────────────────────────────────────────────
export interface Reinscripcion {
  id: string
  fecha: string
  centro: string
  carrera: string
  especialidad: string
  año: number
  modalidad: string
  estado: SolicitudEstado
}

// ─── Beca ──────────────────────────────────────────────────────────────────
export type BecaTipo = 'socioeconomica' | 'desempenho' | 'distancia'
export type BecaEstado = 'pendiente' | 'revision' | 'aprobada' | 'rechazada'

export interface BecaSolicitud {
  id: string
  tipo: BecaTipo
  fecha: string
  estado: BecaEstado
  observaciones?: string
}

// ─── Componentes ───────────────────────────────────────────────────────────
export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'
export type ModalSize = 'sm' | 'md' | 'lg'
export type ToastType = 'success' | 'error' | 'info'
export type BadgeStatus = 'pendiente' | 'aprobada' | 'rechazada' | 'revision' | 'completada'

export interface TableColumn {
  key: string
  label: string
  sortable?: boolean
}

export interface TabItem {
  id: string
  label: string
}

export interface SelectOption {
  value: string
  label: string
}

// ─── Informe ───────────────────────────────────────────────────────────────
export interface InformeGenerado {
  id: string
  fecha: string
  filtros: Record<string, string>
}
