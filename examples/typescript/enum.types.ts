/**
 * Вместо enum используется объект as const: значения остаются литералами,
 * а тип ниже формирует union без отдельного runtime enum.
 */
/* export enum EnumAudioQuality {
	LOW = '96',
	MEDIUM = '160',
	HIGH = '320',
	LOSSLESS = 'FLAC'
} */

export const AudioQuality = {
	LOW: '96',
	MEDIUM: '160',
	HIGH: '320',
	LOSSLESS: 'FLAC'
} as const

export type AudioQuality = (typeof AudioQuality)[keyof typeof AudioQuality]

let q: AudioQuality

q = AudioQuality.LOW
q = '320'

console.log(q)
