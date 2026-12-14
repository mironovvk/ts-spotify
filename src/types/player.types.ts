import type { ITrack } from './music.types'

/**
 * Контракт состояния плеера: используется классом плеера и может служить типом
 * значения в React Context, если приложение решит передавать состояние через контекст.
 */
export interface IPlayerState {
	currentTrack: ITrack | null
	queue: ITrack[]
	history: ITrack[]
	isPlaying: boolean
	volume: number
	currentTime: number
	repeatMode: 'off' | 'one' | 'all'
	isShuffling: boolean
}
