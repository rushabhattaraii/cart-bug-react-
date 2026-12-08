import { useState } from 'react'
import { cartTotal, formatMoney, initialCart } from './cart'
import './App.css'

export default function App() {
  const [items, setItems] = useState(initialCart)

  function setQty(id: string, qty: number) {
    setItems(items.map((item) => (item.id === id ? { ...item, qty } : item)))
  }

  function remove(id: string) {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <main className="cart">
      <h1>Your cart</h1>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <span className="name">{item.name}</span>
            <span className="price">{formatMoney(item.price)}</span>
            <input
              type="number"
              min={1}
              aria-label={`${item.name} quantity`}
              defaultValue={item.qty}
              onChange={(e) => setQty(item.id, Number(e.target.value))}
            />
            <button onClick={() => remove(item.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <p className="total">
        Total: <strong data-testid="total">{formatMoney(cartTotal(items))}</strong>
      </p>
    </main>
  )
}
