import api from './api'

/** Downloads the PDF for a saved resume. Throws an axios error (402 = payment required). */
export async function downloadPdf(id, name) {
  const { data } = await api.get(`/resumes/${id}/pdf`, { responseType: 'blob' })
  const url = URL.createObjectURL(data)
  const a = document.createElement('a')
  a.href = url
  a.download = `${name || 'resume'}.pdf`
  a.click()
  URL.revokeObjectURL(url)
}

/** A readable message for payment / download failures. */
export function errText(err) {
  const s = err.response?.status
  if (s === 502) return 'Could not start the payment. Add your Razorpay test keys to application.properties and restart the backend.'
  if (s === 402) return 'PDF download needs the one-time payment.'
  return err.response?.data?.message || err.message || 'Something went wrong'
}
