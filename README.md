# SGE-CFE — Sistema de Gestión Estudiantil
**CFE · Consejo de Formación en Educación**

## Inicio rápido

```bash
pnpm install
pnpm dev
```

Accede en: http://localhost:5173

## Credenciales mock

| Campo      | Valor      |
|------------|------------|
| Cédula     | `22243234` |
| Contraseña | `cfe2026`  |

## Stack

- **Vue 3** + Composition API + `<script setup>`
- **TypeScript** strict
- **Vite 5**
- **Pinia** (stores: auth, alumno)
- **Vue Router 4** (guards de navegación en ambas direcciones)
- **Tailwind CSS 3**

## Estructura

```
src/
├── types/         # Interfaces TypeScript
├── stores/        # Pinia: auth.ts, alumno.ts
├── router/        # Vue Router + navigation guard
├── components/
│   ├── ui/        # 10 componentes base reutilizables
│   └── layout/    # AppShell, Sidebar, TopBar
└── views/         # Login, Dashboard, Inscripciones,
                   # Evaluaciones, Becas, Perfil
```
## Proyecto ConceptuaL
este es un sistema desarrollado exclusivamente con fines académicos y de demostración técnica para mi portafolio. No es un software oficial, no está avalado, ni fue desarrollado en relación laboral o comercial.