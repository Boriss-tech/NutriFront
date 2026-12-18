// Cliente para comunicarse con el backend (NutriBack).
// En desarrollo, VITE_API_URL vacío usa el proxy de Vite (/api -> localhost:3001).
// En producción, define VITE_API_URL con la URL pública del backend.
const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}/api${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })

  const data = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(data?.error || `Error ${response.status}`)
  }
  return data
}

export const getHealth = () => request('/health')

export const sendContact = (payload) =>
  request('/contact', { method: 'POST', body: JSON.stringify(payload) })
