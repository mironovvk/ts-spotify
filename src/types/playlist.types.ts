import type { IBase, ITrack, TId, TImageUrl } from './music.types'

/**
 * Модель плейлиста наследует общие поля от IBase и связывает плейлист с его треками.
 */
export interface IPlaylist extends IBase {
	name: string
	description?: string
	tracks: ITrack[]
	coverImage: TImageUrl
	owner: {
		id: TId
		displayName: string
		isPremium: boolean
	}
	isPublic: boolean
	followers: number
}
