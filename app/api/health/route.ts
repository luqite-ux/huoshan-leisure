import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ ok: true, service: 'huoshan-leisure' }, { headers: { 'Cache-Control': 'no-store' } })
}
