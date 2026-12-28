import { checkArray } from "../helpers/checkArray";
import { len } from "./len";
import { push } from "./push";

/**
 * Фильтрует массив: возвращает новый массив элементов,
 * для которых callback вернул истинное значение.
 *
 * ⚠️ Функция ИММУТАБЕЛЬНАЯ — исходный массив не изменяется.
 *
 * Поведение:
 * - Callback вызывается для каждого элемента с аргументами (элемент, индекс, массив).
 * - Элемент попадает в результат, если callback вернул truthy-значение.
 * - Порядок элементов сохраняется.
 * - Для пустого массива возвращается пустой массив.
 *
 * @param {Array} arr - массив для фильтрации
 * @param {Function} callback - функция (element, index, array) → boolean
 * @returns {Array} новый массив отфильтрованных элементов
 *
 * @throws {TypeError} если `arr` не массив
 * @throws {TypeError} если `callback` не функция
 *
 * @example
 * filter([1, 2, 3, 4], x => x % 2 === 0);   // [2, 4]
 * filter([1, 3, 5], x => x > 10);           // []
 * filter([], () => true);                   // []
 */

export function filter(arr, callback) {
  
  checkArray(arr);

  if (typeof callback !== "function") {
    throw new TypeError("callback must be a function");
  }

  const length = len(arr);

  const res = [];

  for (let i = 0; i < length; i++) {
    if (callback(arr[i], i, arr)) {
      push(res, arr[i]);
    }
  }

  return res;
}
