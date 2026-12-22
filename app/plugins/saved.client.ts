export default defineNuxtPlugin(() => {
  onNuxtReady(() => {
    const { saved } = useSaved()
    try {
      const stored: unknown = JSON.parse(localStorage.getItem('haven-saved') || '[]')
      if (Array.isArray(stored))
        saved.value = stored.filter((id): id is number => typeof id === 'number')
    } catch {
      /* An unavailable browser store should not prevent browsing. */
    }
    watch(
      saved,
      (value) => {
        try {
          localStorage.setItem('haven-saved', JSON.stringify(value))
        } catch {
          /* Saving is optional. */
        }
      },
      { deep: true },
    )
  })
})
