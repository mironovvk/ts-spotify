/**
 * Композиция интерфейсов разделяет данные на небольшие связанные части,
 * а `extends` собирает их в модель с общими полями.
 *
 * @example
 * ```ts
 * interface ITrackMetadata {
 *   id: string
 *   createdAt: Date
 * }
 *
 * interface ITrackContent {
 *   title: string
 *   audioUrl: string
 * }
 *
 * interface ITrack extends ITrackMetadata, ITrackContent {}
 * ```
 */
