import { reactive, computed } from 'vue'

const state = reactive({
  items: [],
  isOpen: false,
  termsAccepted: false,
})

export function useCart() {
  const itemCount = computed(() =>
    state.items.reduce((sum, item) => sum + item.qty, 0)
  )

  const subtotal = computed(() =>
    state.items.reduce((sum, item) => sum + item.price * item.qty, 0)
  )

  function addToCart(product) {
    const existing = state.items.find((i) => i.id === product.id)
    if (existing) {
      existing.qty++
    } else {
      state.items.push({ ...product, qty: 1 })
    }
    state.isOpen = true
  }

  function removeItem(id) {
    const idx = state.items.findIndex((i) => i.id === id)
    if (idx !== -1) state.items.splice(idx, 1)
  }

  function updateQty(id, delta) {
    const item = state.items.find((i) => i.id === id)
    if (!item) return
    item.qty += delta
    if (item.qty <= 0) removeItem(id)
  }

  function openCart() { state.isOpen = true }
  function closeCart() { state.isOpen = false }
  function toggleCart() { state.isOpen = !state.isOpen }

  return {
    items: state.items,
    isOpen: computed(() => state.isOpen),
    termsAccepted: computed({
      get: () => state.termsAccepted,
      set: (v) => { state.termsAccepted = v },
    }),
    itemCount,
    subtotal,
    addToCart,
    removeItem,
    updateQty,
    openCart,
    closeCart,
    toggleCart,
  }
}
