import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type {
  Materia, Docente, EvaluacionDocente, EvaluacionInstitucional,
  Solicitud, Reinscripcion, BecaSolicitud, InformeGenerado
} from '@/types'

export const useAlumnoStore = defineStore('alumno', () => {

  // ── Materias año actual ─────────────────────────────────────────────────
  const materiasActuales = ref<Materia[]>([
    { id: 'm1', nombre: 'Didáctica de la Matemática', docente: 'Prof. Carmen Techera', año: 3, aprobada: false },
    { id: 'm2', nombre: 'Psicología Evolutiva II', docente: 'Prof. Roberto Silveira', año: 3, aprobada: false },
    { id: 'm3', nombre: 'Lengua y Literatura III', docente: 'Prof. Ana Bentancur', año: 3, aprobada: false },
    { id: 'm4', nombre: 'Ciencias Sociales III', docente: 'Prof. Diego Moreira', año: 3, aprobada: false },
    { id: 'm5', nombre: 'Práctica Docente III', docente: 'Prof. Laura Figueiredo', año: 3, aprobada: false },
  ])

  // ── Materias aprobadas (años 1-2) ───────────────────────────────────────
  const materiasAprobadas = ref<Materia[]>([
    { id: 'a1', nombre: 'Pedagogía I', docente: 'Prof. María Castro', año: 1, calificacion: 9, fechaExamen: '2023-12-05', instancia: '1ra', aprobada: true },
    { id: 'a2', nombre: 'Psicología Educacional I', docente: 'Prof. Luis Méndez', año: 1, calificacion: 8, fechaExamen: '2023-12-07', instancia: '1ra', aprobada: true },
    { id: 'a3', nombre: 'Lengua y Literatura I', docente: 'Prof. Sofía Ramos', año: 1, calificacion: 11, fechaExamen: '2023-12-12', instancia: '1ra', aprobada: true },
    { id: 'a4', nombre: 'Matemática I', docente: 'Prof. Jorge Pérez', año: 1, calificacion: 7, fechaExamen: '2023-12-14', instancia: '2da', aprobada: true },
    { id: 'a5', nombre: 'Ciencias Naturales I', docente: 'Prof. Elena Suárez', año: 1, calificacion: 10, fechaExamen: '2023-12-19', instancia: '1ra', aprobada: true },
    { id: 'a6', nombre: 'Historia de la Educación', docente: 'Prof. Ricardo Nunes', año: 1, calificacion: 9, fechaExamen: '2024-02-27', instancia: '2da', aprobada: true },
    { id: 'a7', nombre: 'Expresión Artística I', docente: 'Prof. Valeria Ortiz', año: 1, calificacion: 12, fechaExamen: '2023-12-21', instancia: '1ra', aprobada: true },
    { id: 'a8', nombre: 'Educación Física I', docente: 'Prof. Marcos Ibarra', año: 1, calificacion: 10, fechaExamen: '2023-12-22', instancia: '1ra', aprobada: true },
    { id: 'a9', nombre: 'Pedagogía II', docente: 'Prof. María Castro', año: 2, calificacion: 8, fechaExamen: '2024-12-04', instancia: '1ra', aprobada: true },
    { id: 'a10', nombre: 'Psicología Evolutiva I', docente: 'Prof. Roberto Silveira', año: 2, calificacion: 9, fechaExamen: '2024-12-06', instancia: '1ra', aprobada: true },
    { id: 'a11', nombre: 'Lengua y Literatura II', docente: 'Prof. Ana Bentancur', año: 2, calificacion: 10, fechaExamen: '2024-12-11', instancia: '1ra', aprobada: true },
    { id: 'a12', nombre: 'Matemática II', docente: 'Prof. Jorge Pérez', año: 2, calificacion: 6, fechaExamen: '2025-02-25', instancia: '2da', aprobada: true },
    { id: 'a13', nombre: 'Ciencias Sociales II', docente: 'Prof. Diego Moreira', año: 2, calificacion: 8, fechaExamen: '2024-12-16', instancia: '1ra', aprobada: true },
    { id: 'a14', nombre: 'Práctica Docente II', docente: 'Prof. Laura Figueiredo', año: 2, calificacion: 11, fechaExamen: '2024-12-18', instancia: '1ra', aprobada: true },
    { id: 'a15', nombre: 'Tecnología Educativa', docente: 'Prof. Carlos Vidal', año: 2, calificacion: 9, fechaExamen: '2024-12-20', instancia: '1ra', aprobada: true },
    { id: 'a16', nombre: 'Expresión Artística II', docente: 'Prof. Valeria Ortiz', año: 2, calificacion: 8, fechaExamen: '2024-12-23', instancia: '1ra', aprobada: true },
  ])

  // ── Docentes ────────────────────────────────────────────────────────────
  const docentes = ref<Docente[]>([
    { id: 'd1', nombre: 'Prof. Carmen Techera', materia: 'Didáctica de la Matemática' },
    { id: 'd2', nombre: 'Prof. Roberto Silveira', materia: 'Psicología Evolutiva II' },
    { id: 'd3', nombre: 'Prof. Ana Bentancur', materia: 'Lengua y Literatura III' },
    { id: 'd4', nombre: 'Prof. Diego Moreira', materia: 'Ciencias Sociales III' },
    { id: 'd5', nombre: 'Prof. Laura Figueiredo', materia: 'Práctica Docente III' },
  ])

  // ── Evaluaciones ────────────────────────────────────────────────────────
  const evaluacionesDocentes = ref<EvaluacionDocente[]>([
    { docenteId: 'd1', estado: 'pendiente' },
    { docenteId: 'd2', estado: 'pendiente' },
    { docenteId: 'd3', estado: 'pendiente' },
    { docenteId: 'd4', estado: 'pendiente' },
    { docenteId: 'd5', estado: 'pendiente' },
  ])

  const evaluacionesInstitucionales = ref<EvaluacionInstitucional[]>([
    {
      centroId: 'c1',
      centroBombre: "IINN - Institutos Normales 'María Stagnero de Munar' y 'Joaquín R. Sánchez'",
      estado: 'pendiente',
    },
  ])

  // ── Solicitudes perfil ──────────────────────────────────────────────────
  const solicitudes = ref<Solicitud[]>([
    { id: 's1', tipo: 'cambio_turno', fecha: '2024-04-15', estado: 'aprobada', observaciones: 'Cambio aprobado para el turno vespertino.' },
    { id: 's2', tipo: 'revalida', fecha: '2025-03-10', estado: 'revision', observaciones: 'Documentación recibida, en evaluación.' },
  ])

  // ── Reinscripciones ─────────────────────────────────────────────────────
  const reinscripciones = ref<Reinscripcion[]>([
    { id: 'r1', fecha: '2023-03-05', centro: "IINN - Institutos Normales", carrera: '01 - Magisterio', especialidad: 'Maestro de Educación Primaria', año: 1, modalidad: 'Presencial', estado: 'aprobada' },
    { id: 'r2', fecha: '2024-03-08', centro: "IINN - Institutos Normales", carrera: '01 - Magisterio', especialidad: 'Maestro de Educación Primaria', año: 2, modalidad: 'Presencial', estado: 'aprobada' },
    { id: 'r3', fecha: '2025-03-07', centro: "IINN - Institutos Normales", carrera: '01 - Magisterio', especialidad: 'Maestro de Educación Primaria', año: 3, modalidad: 'Presencial', estado: 'aprobada' },
  ])

  // ── Becas ───────────────────────────────────────────────────────────────
  const becaSolicitudes = ref<BecaSolicitud[]>([
    { id: 'b1', tipo: 'socioeconomica', fecha: '2024-08-20', estado: 'rechazada', observaciones: 'Documentación incompleta. Faltó constancia de ingresos familiares actualizada.' },
  ])

  // ── Informes ────────────────────────────────────────────────────────────
  const informesGenerados = ref<InformeGenerado[]>([
    { id: 'i1', fecha: '2025-07-15', filtros: { ciclo: '2024', carrera: 'Magisterio', docente: 'Todos' } },
  ])

  // ── Getters ─────────────────────────────────────────────────────────────
  const evalPendientesCount = computed(() =>
    evaluacionesDocentes.value.filter(e => e.estado === 'pendiente').length +
    evaluacionesInstitucionales.value.filter(e => e.estado === 'pendiente').length
  )

  const promedioGeneral = computed(() => {
    const aprobadas = materiasAprobadas.value.filter(m => m.calificacion !== undefined)
    if (!aprobadas.length) return 0
    const sum = aprobadas.reduce((acc, m) => acc + (m.calificacion ?? 0), 0)
    return Math.round((sum / aprobadas.length) * 10) / 10
  })

  // ── Actions ─────────────────────────────────────────────────────────────
  function guardarEvaluacionDocente(docenteId: string, scores: Record<string, number>, comentarios: string): void {
    const idx = evaluacionesDocentes.value.findIndex(e => e.docenteId === docenteId)
    if (idx !== -1) {
      evaluacionesDocentes.value[idx] = { docenteId, estado: 'completada', scores, comentarios }
    }
  }

  function guardarEvaluacionInstitucional(centroId: string, scores: Record<string, number>, comentarios: string): void {
    const idx = evaluacionesInstitucionales.value.findIndex(e => e.centroId === centroId)
    if (idx !== -1) {
      evaluacionesInstitucionales.value[idx] = {
        ...evaluacionesInstitucionales.value[idx],
        estado: 'completada', scores, comentarios
      }
    }
  }

  function enviarSolicitud(tipo: Solicitud['tipo'], _datos: Record<string, string>): void {
    const nueva: Solicitud = {
      id: `s${Date.now()}`,
      tipo,
      fecha: new Date().toISOString().split('T')[0],
      estado: 'pendiente',
    }
    solicitudes.value.unshift(nueva)
  }

  function enviarReinscripcion(datos: Partial<Reinscripcion>): void {
    const nueva: Reinscripcion = {
      id: `r${Date.now()}`,
      fecha: new Date().toISOString().split('T')[0],
      centro: datos.centro ?? '',
      carrera: datos.carrera ?? '',
      especialidad: datos.especialidad ?? '',
      año: datos.año ?? 3,
      modalidad: datos.modalidad ?? 'Presencial',
      estado: 'pendiente',
    }
    reinscripciones.value.unshift(nueva)
  }

  function enviarBeca(tipo: BecaSolicitud['tipo']): void {
    const nueva: BecaSolicitud = {
      id: `b${Date.now()}`,
      tipo,
      fecha: new Date().toISOString().split('T')[0],
      estado: 'pendiente',
    }
    becaSolicitudes.value.unshift(nueva)
  }

  function agregarInforme(filtros: Record<string, string>): void {
    informesGenerados.value.unshift({
      id: `i${Date.now()}`,
      fecha: new Date().toISOString().split('T')[0],
      filtros,
    })
  }

  return {
    materiasActuales,
    materiasAprobadas,
    docentes,
    evaluacionesDocentes,
    evaluacionesInstitucionales,
    solicitudes,
    reinscripciones,
    becaSolicitudes,
    informesGenerados,
    evalPendientesCount,
    promedioGeneral,
    guardarEvaluacionDocente,
    guardarEvaluacionInstitucional,
    enviarSolicitud,
    enviarReinscripcion,
    enviarBeca,
    agregarInforme,
  }
})
