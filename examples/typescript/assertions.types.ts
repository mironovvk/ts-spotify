import type { ITrack } from '../../src/types/music.types'

/** Приведение типов подсказывает TypeScript тип DOM-элемента, но не проверяет его в runtime. */
export const audioElement = document.getElementById(
	'audio'
) as HTMLAudioElement | null
export const progressBar = document.querySelector(
	'.progress'
) as HTMLDivElement | null

interface ISpotifyResponse {
	tracks: ITrack[]
}

/** Пример чтения API-ответа и приведения его к ожидаемой форме. */
export async function fetchTracks(): Promise<ITrack[]> {
	const response = await fetch('/api/tracks')
	const data = (await response.json()) as ISpotifyResponse

	return data.tracks
}
