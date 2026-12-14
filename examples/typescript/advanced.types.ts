import type { ITrack } from '../../src/types/music.types'

/** Условный тип извлекает тип элемента массива через infer. */
type ExtractArrayType<T> = T extends (infer U)[] ? U : never

/** Для ITrack[] результатом становится тип одного трека — ITrack. */
export type TrackType = ExtractArrayType<ITrack[]>

/** Partial и mapped types позволяют создавать варианты модели с другими ограничениями полей. */
type Optional<T> = {
  [K in keyof T]?: T[K]
}

type Nullable<T> = {
  [K in keyof T]: T[K] | null
} 

/* type TrackDraft = Optional<ITrack> */
/* type TrackUpdate = Nullable<ITrack> */

type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K]
}

type TrackGetters = Getters<Omit<ITrack , keyof IBase>>
