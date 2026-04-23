import { NextResponse } from 'next/server'
import { buildPayUPayload } from '@/lib/payu'

export async function GET(request: Request) {
  const item = request.nextUrl.searchParams.get('item') || 'premium-poem'
  const payload = buildPayUPayload(item)

  return NextResponse.json({ message: 'PayU checkout stub', payload })
}
