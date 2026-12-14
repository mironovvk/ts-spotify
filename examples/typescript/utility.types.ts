import type { IBase, ITrack, TId } from '../../src/types/music.types'
import type { IPlaylist } from '../../src/types/playlist.types'

/** Partial делает обновляемые поля необязательными, а Omit исключает базовые поля сущности. */
export function updateTrack(
	trackId: TId,
	data: Partial<Omit<ITrack, keyof IBase>>
): void {
	console.log('Updating track:', trackId, data)
}

interface IUser {
	name?: string
	age?: number
	city?: string
}

export type TUserProfile = Required<IUser>
/** Pick оставляет у модели только выбранные свойства. */
export type TMainUserProfile = Pick<TUserProfile, 'name' | 'age'>

/** Record задаёт тип значений для словаря со строковыми ключами. */
type TUserDictionary = Record<string, string>

export const userDict: TUserDictionary = {
	man: 'Мужчина',
	literally: 'Буквально',
	obviously: 'Очевидно'
}

/** Readonly запрещает менять свойства плейлиста через этот тип. */
export type LockPlaylist = Readonly<IPlaylist>

/** ReturnType и Parameters выводят тип результата и аргументов существующей функции. */
/* type TUpdateTrackResponse = ReturnType<typeof updateTrack> */
/* type TUpdateTrackParams = Parameters<typeof updateTrack> */
