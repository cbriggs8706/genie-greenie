import { H1 } from '@/components/headings'
import NicknameQuiz from '@/components/nickname/NicknameQuiz'

export default function NicknameQuizPage() {
	return (
		<div className="mx-auto max-w-3xl">
			<H1 className="mb-4 text-3xl sm:text-4xl md:text-4xl lg:text-5xl">
				Nickname Quiz
			</H1>
			<NicknameQuiz />
		</div>
	)
}
