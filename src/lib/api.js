const API_BASE = import.meta.env.VITE_API_URL || ''

export async function submitQuoteRequest(data) {
  const response = await fetch(`${API_BASE}/api/quote`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || 'Falha ao enviar pedido. Tente novamente.')
  }

  return response.json()
}

export async function subscribeNewsletter(email) {
  const response = await fetch(`${API_BASE}/api/newsletter`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({ email }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || 'Falha ao subscrever. Tente novamente.')
  }

  return response.json()
}