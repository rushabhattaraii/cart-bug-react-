import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('cart', () => {
  it('shows the starting total', () => {
    render(<App />)
    expect(screen.getByTestId('total')).toHaveTextContent('$9.79')
  })

  it('keeps each quantity on its own row after removing an item', async () => {
    const user = userEvent.setup()
    render(<App />)

    const bread = screen.getByLabelText('Bread quantity')
    await user.clear(bread)
    await user.type(bread, '4')

    await user.click(screen.getAllByRole('button', { name: 'Remove' })[0]) // Milk

    expect(screen.getByLabelText('Bread quantity')).toHaveValue(4)
    expect(screen.getByLabelText('Eggs quantity')).toHaveValue(1)
  })

  it('shows a money total with two decimals after removing an item', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getAllByRole('button', { name: 'Remove' })[0]) // Milk

    expect(screen.getByTestId('total')).toHaveTextContent('$7.30')
    expect(screen.getByTestId('total')).not.toHaveTextContent('00000')
  })
})
