import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'
import { getMicroskillsForCatalog } from './public'

async function getCompletedMicroskillIdsForUser(userId: string) {
	const admin = createAdminClient()
	const { data, error } = await admin
		.from('certificates')
		.select('microskill_id')
		.eq('user_id', userId)
		.order('earned_at', { ascending: false })

	if (error) throw new Error(error.message)

	const ids = new Set<number>()
	for (const row of data ?? []) {
		if (typeof row.microskill_id === 'number') {
			ids.add(row.microskill_id)
		}
	}

	return Array.from(ids)
}

async function loadCompletionIds() {
	try {
		const supabase = await createClient()
		const { data: { user } } = await supabase.auth.getUser()
		return user ? await getCompletedMicroskillIdsForUser(user.id) : []
	} catch (error) {
		console.error('Unable to load microskill completions', error)
		return []
	}
}

export async function loadCatalog() {
	const [microskills, completedMicroskillIds] = await Promise.all([
		getMicroskillsForCatalog(),
		loadCompletionIds(),
	])
	return { microskills, completedMicroskillIds }
}
