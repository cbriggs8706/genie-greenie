export default function LoadingSpinner({ title = 'Looking up nicknames…' }: { title?: string }) {
	return (
		<div role="status" className="flex flex-col items-center gap-3 py-8 text-center">
			<div className="h-10 w-10 rounded-full border-4 border-green-700 border-t-transparent motion-safe:animate-spin" />
			<p className="text-lg text-sky-900">{title}</p>
			<p className="text-sm text-sky-800">The first request can take a minute.</p>
		</div>
	)
}
