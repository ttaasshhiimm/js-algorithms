import { checkIndexArray } from "../array-utils/helpers/checkIndexArray";
import { len } from "../array-utils/len";

/**
 * Копирует часть массива в новый массив.
 *
 * ⚠️ Функция ИММУТАБЕЛЬНАЯ — исходный массив `arr` не изменяется.
 * Возвращается новый массив, содержащий копию выбранных элементов.
 *
 * Границы:
 * - `start` включается, `end` не включается (как в Array.prototype.slice).
 * - Отрицательные `start`/`end` отсчитываются с конца: `len(arr) + index`.
 * - Если после приведения индекс остался отрицательным — он обнуляется.
 * - Если индекс больше длины — он обрезается до `len(arr)`.
 *
 * @param {Array} arr - исходный массив (не изменяется)
 * @param {number} [start=0] - начальный индекс (включая).
 *   Если отрицательный — отсчёт с конца массива.
 * @param {number} [end=len(arr)] - конечный индекс (не включая).
 *   Если не передан — копирование до конца массива.
 *   Если отрицательный — отсчёт с конца массива.
 * @returns {Array} новый массив из скопированных элементов
 *
 * @throws {TypeError} если `start` или `end` не являются числами
 *
 * @example
 * // обычный случай
 * slice([1, 2, 3, 4], 1, 3); // [2, 3]
 *
 * @example
 * // end не передан — до конца
 * slice([1, 2, 3, 4], 2);    // [3, 4]
 *
 * @example
 * // отрицательный start — с конца
 * slice([1, 2, 3, 4], -2);   // [3, 4]
 *
 * @example
 * // отрицательный end — не включая элемент с конца
 * slice([1, 2, 3, 4], 0, -1); // [1, 2, 3]
 *
 * @example
 * // исходный массив не меняется
 * const arr = [1, 2, 3];
 * const result = slice(arr, 0, 2);
 * console.log(arr);    // [1, 2, 3] — без изменений
 * console.log(result); // [1, 2]    — новый массив
 */
export function slice(arr, start=0, end=len(arr)) {
  checkIndexArray(arr,start);
  checkIndexArray(arr,end);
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
