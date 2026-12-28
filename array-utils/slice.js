import { checkIndexArray } from "../helpers/checkIndexArray";
import { len } from "./len";

/**
 * Возвращает новый массив — копию части исходного массива.
 *
 * Функция ИММУТАБЕЛЬНАЯ — исходный массив не изменяется.
 *
 * Границы:
 * - `start` включается в результат, `end` — нет.
 * - Если `end` не передан — копируется до конца массива.
 * - Отрицательные `start`/`end` дают обратный индекс:
 *   -1 — последний индекс, -2 — предпоследний и т.д.
 * - Если границы выходят за пределы массива — они обрезаются по его длине.
 *
 * @param {Array} arr - исходный массив (не изменяется)
 * @param {number} [start=0] - начальный индекс (включая)
 * @param {number} [end] - конечный индекс (не включая); по умолчанию — до конца массива
 * @returns {Array} новый массив из скопированных элементов
 *
 * @throws {TypeError} если `start` или `end` не являются числами
 *
 * @example
 * slice([1, 2, 3, 4], 1, 3);   // [2, 3]
 * slice([1, 2, 3, 4], 2);      // [3, 4]      — end не передан
 * slice([1, 2, 3, 4], -2);     // [3, 4]      — start с конца
 * slice([1, 2, 3, 4], 0, -1);  // [1, 2, 3]   — end с конца
 *
 * const arr = [1, 2, 3];
 * const result = slice(arr, 0, 2);
 * // arr    → [1, 2, 3]  (не изменён)
 * // result → [1, 2]     (новый массив)
 */
export function slice(arr, start = 0, end = len(arr)) {
  checkIndexArray(arr, start);
  checkIndexArray(arr, end);
  const length = len(arr);
  const newArray = [];

  if (start < 0) start = length + start;
  if (start < 0) start = 0;
  if (start > length) start = length;

  if (end < 0) end = length + end;
  if (end < 0) end = 0;
  if (end > length) end = length;

  for (let i = start, j = 0; i < end && i < length; i++, j++) {
    newArray[j] = arr[i];
  }
  return newArray;
}
