import { render, screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import App from './App.jsx'
import { ToastProvider } from './lib/toast.jsx'

describe('Landing Sala Soluções', () => {
  const renderWithProviders = (ui) => render(<ToastProvider>{ui}</ToastProvider>)

  test('renderiza a landing sem erros', () => {
    renderWithProviders(<App />)
    expect(screen.getAllByAltText(/sala soluções/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/peça orçamento/i).length).toBeGreaterThan(0)
  })
})