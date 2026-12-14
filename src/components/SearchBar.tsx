import type { ChangeEvent, FormEvent, KeyboardEvent } from 'react'

/** Поле поиска-заготовка: подключите обработчики к поисковой логике приложения. */
export function SearchBar() {
	const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
		const query = e.target.value
		/** Здесь подключается поиск по введённому запросу. */
		console.log('Searching for:', query)
	}

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		/** Здесь можно отправить поисковый запрос. */
	}

	const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			/** Здесь можно обработать быстрый поиск по Enter. */
		}
	}

	return (
		<form onSubmit={handleSubmit}>
			<input
				onChange={handleSearch}
				onKeyDown={handleKeyDown}
				placeholder="Search tracks..."
			/>
		</form>
	)
}
