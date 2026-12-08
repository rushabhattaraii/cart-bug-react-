export type CartItem = {
  id: string
  name: string
  price: number // dollars
  qty: number
}

export const initialCart: CartItem[] = [
  { id: 'milk', name: 'Milk', price: 2.49, qty: 1 },
  { id: 'bread', name: 'Bread', price: 3.1, qty: 1 },
  { id: 'eggs', name: 'Eggs', price: 4.2, qty: 1 },
]

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0)
}

export function formatMoney(amount: number): string {
  return '$' + amount
}
