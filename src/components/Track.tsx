import type { ITrack } from '../types/music.types'

interface Props {
	track: ITrack
}

/** Отображает название трека из общей модели ITrack. */
export function Track({ track }: Props) {
	return <div>{track.title}</div>
}
