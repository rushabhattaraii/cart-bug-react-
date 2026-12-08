export type CartItem = {
  id: string
  name: string
  priceCents: number // whole cents avoid floating-point errors
  qty: number
}

export const initialCart: CartItem[] = [
  { id: 'milk', name: 'Milk', priceCents: 249, qty: 1 },
  { id: 'bread', name: 'Bread', priceCents: 310, qty: 1 },
  { id: 'eggs', name: 'Eggs', priceCents: 420, qty: 1 },
]

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.priceCents * item.qty, 0)
}

export function formatMoney(cents: number): string {
  return '$' + (cents / 100).toFixed(2)
}
