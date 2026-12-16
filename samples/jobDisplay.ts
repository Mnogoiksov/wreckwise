import { IJob } from '@/types/types'

function isMeaningfulString(value: unknown): value is string {
	if (typeof value !== 'string') return false
	const trimmed = value.trim()
	if (trimmed.length === 0) return false
	return trimmed.toLowerCase() !== 'n/a'
}

export function getJobDisplayTitle(job: IJob): string {
	const title = (job as any).title
	if (isMeaningfulString(title)) return title.trim()

	const jobNumber = (job as any).jobNumber
	if (isMeaningfulString(jobNumber)) return jobNumber.trim()

	return `Task ${job.id}`
}

export function getJobDisplaySubtitle(job: IJob): string {
	const description = (job as any).description
	if (isMeaningfulString(description)) return description.trim()
	return ''
}

export function getJobDisplayNumber(job: IJob): string {
	const jobNumber = (job as any).jobNumber
	if (isMeaningfulString(jobNumber)) return jobNumber.trim()
	return `TASK-${job.id}`
}
