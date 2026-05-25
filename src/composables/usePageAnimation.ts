import { ref, onMounted } from 'vue'

/**
 * Composable para animaciones de entrada de página.
 * Devuelve `visible` que se vuelve true después del primer tick,
 * permitiendo animaciones CSS con Tailwind.
 */
export function usePageAnimation(delayMs = 30) {
  const visible = ref(false)

  onMounted(() => {
    setTimeout(() => { visible.value = true }, delayMs)
  })

  return { visible }
}
