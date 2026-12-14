/**
 * Вспомогательные типы позволяют раскрыть структуру сложного типа и повторно
 * использовать тип props, уже заданный HTML-элементом или React-компонентом.
 *
 * @example
 * ```ts
 * type Debug<T> = { [K in keyof T]: T[K] }
 * type ButtonProps = ComponentProps<'button'>
 * ```
 */
