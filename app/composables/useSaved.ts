export const useSaved = () => {
  const saved = useState<number[]>('saved-properties', () => [])
  const toggle = (id: number) => {
    saved.value = saved.value.includes(id)
      ? saved.value.filter((item) => item !== id)
      : [...saved.value, id]
  }
  return { saved, toggle }
}
