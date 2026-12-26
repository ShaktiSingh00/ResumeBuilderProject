import api from './api'

function loadScript() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve()
    const s = document.createElement('script')
    s.src = 'https://checkout.razorpay.com/v1/checkout.js'
    s.onload = resolve
    s.onerror = () => reject(new Error('Could not load Razorpay'))
    document.body.appendChild(s)
  })
}

/** Creates an order, opens Razorpay Checkout, verifies on the server. Resolves with the updated user. */
export async function payForPremium() {
  await loadScript()
  const { data: order } = await api.post('/payments/order')
  return new Promise((resolve, reject) => {
    const rzp = new window.Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      order_id: order.orderId,
      name: 'ResumeBuilder',
      description: 'Unlock PDF downloads',
      handler: async (res) => {
        try {
          const { data } = await api.post('/payments/verify', {
            razorpayOrderId: res.razorpay_order_id,
            razorpayPaymentId: res.razorpay_payment_id,
            razorpaySignature: res.razorpay_signature,
          })
          resolve(data)
        } catch (e) { reject(e) }
      },
      modal: { ondismiss: () => reject(new Error('Payment cancelled')) },
    })
    rzp.open()
  })
}
