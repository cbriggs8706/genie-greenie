import { NextResponse } from 'next/server'
import { loadCatalog } from '@/lib/learn/catalog'

export async function GET() {
	try {
		return NextResponse.json(await loadCatalog())
	} catch (error) {
		console.error('Unable to load microskills', error)
		return NextResponse.json({ error: 'Unable to load microskills' }, { status: 500 })
	}
}
