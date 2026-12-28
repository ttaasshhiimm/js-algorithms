/**
 * Создаёт глубокую копию значения.
 *
 * ⚠️ Функция ИММУТАБЕЛЬНАЯ — исходное значение не изменяется.
 *
 * Поведение:
 * - Примитивы (число, строка, булево, undefined, symbol, bigint) — возвращаются как есть.
 * - null — возвращается как есть.
 * - Массив — возвращается новый массив с глубокими копиями элементов.
 * - Объект — возвращается новый объект с глубокими копиями значений.
 * - Вложенные массивы и объекты копируются рекурсивно — на всех уровнях.
 * - Изменения в копии не влияют на оригинал (полная независимость).
 *
 * @param {*} value - значение для глубокого копирования
 * @returns {*} глубокая копия значения
 *
 * @example
 * cloneDeep(42);              // 42
 * cloneDeep("hello");         // "hello"
 * cloneDeep(null);            // null
 * cloneDeep([1, 2]);          // [1, 2] — новый массив
 * cloneDeep({ a: 1, b: 2 });  // { a: 1, b: 2 } — новый объект
 * cloneDeep({ a: { b: [1, 2] } }); // { a: { b: [1, 2] } } — вложенные тоже новые
 */
export function cloneDeep(value) {

  if (Array.isArray(value)) {
  const copy = [];
  for (let i = 0; i < len(value); i++) {
    push(copy, cloneDeep(value[i])); 
  }
  return copy;
} else if (value !== null && typeof value === "object") {
    const copy = {};
    for (const key in value) {
      if (value.hasOwnProperty(key)) {
        copy[key] = cloneDeep(value[key]); 
      }
    }
    return copy;
  } else {
    return value;
  }
}
