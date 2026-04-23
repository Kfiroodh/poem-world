export const payuMerchantKey = process.env.PAYU_MERCHANT_KEY || ''
export const payuSalt = process.env.PAYU_SALT || ''
export const payuBaseUrl = process.env.PAYU_BASE_URL || 'https://test.payu.in'

export function buildPayUPayload(item: string) {
  const txnid = `${item}-${Date.now()}`
  return {
    key: payuMerchantKey,
    txnid,
    amount: item === 'subscription' ? '299.00' : '99.00',
    productinfo: item === 'subscription' ? 'Premium subscription' : `Premium poem ${item}`,
    firstname: 'PoemWorld User',
    email: 'user@example.com',
    phone: '9999999999',
    surl: process.env.PAYU_SUCCESS_URL || 'https://example.com/success',
    furl: process.env.PAYU_FAILURE_URL || 'https://example.com/failure',
    service_provider: 'payu_paisa',
  }
}
