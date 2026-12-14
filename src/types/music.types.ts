/** Общие строковые идентификаторы музыкальных сущностей. */
export type TId = string
export type TImageUrl = string

/*
	type Duration = number
	type isPublished = boolean
	type artist = null | string
	type album = undefined | string
*/

/** Состояние асинхронной операции, заданное union-типом допустимых значений. */
export type TStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

type TBase = {
	id: TId
	createdAt: string
	updatedAt: string
}

export type TArtist = {
	name: string
	image: TImageUrl
	isVerified: boolean
} & TBase

/** Базовые поля, повторно используемые моделями через наследование интерфейсов. */
export interface IBase {
	id: TId
	createdAt: string
	updatedAt: string
}

/** Исполнитель расширяет базовую сущность данными, специфичными для артиста. */
export interface IArtist extends IBase {
	name: string
	image: TImageUrl
	isVerified: boolean
}

/** Модель трека использует IArtist как вложенную сущность и IBase для общих полей. */
export interface ITrack extends IBase {
	artist: IArtist
	title: string
	duration: number
	isPublished: boolean
	audioUrl: string
}

