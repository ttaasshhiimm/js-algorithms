import { checkArray } from "../helpers/checkArray";
import { len } from "./len";

/**
 * Возвращает индекс первого элемента, удовлетворяющего условию callback.
 *
 * ⚠️ Функция ИММУТАБЕЛЬНАЯ — исходный массив не изменяется.
 * Останавливается на первом элементе, для которого callback вернул true.
 *
 * Поведение:
 * - Callback вызывается для каждого элемента с аргументами (элемент, индекс, массив).
 * - Возвращается индекс первого элемента, для которого callback вернул truthy-значение.
 * - Если ни один элемент не подошёл — возвращается -1.
 * - Для пустого массива возвращается -1.
 *
 * @param {Array} arr - массив для поиска
 * @param {Function} callback - функция (element, index, array) → boolean
 * @returns {number} индекс первого подходящего элемента, или -1 если не найден
 *
 * @throws {TypeError} если `arr` не массив
 * @throws {TypeError} если `callback` не функция
 *
 * @example
 * findIndex([1, 2, 3, 4], x => x > 2);   // 2
 * findIndex([1, 2, 3], x => x > 10);     // -1
 * findIndex([], () => true);              // -1
 */

export function findIndex(arr, callback) {
  
  checkArray(arr);

  if (typeof callback !== "function") {
    throw new TypeError("callback must be a function");
  }

  const length = len(arr);

  for (let i = 0; i < length; i++) {
    if (callback(arr[i], i, arr)) {
      return i;  
    }
  }

  return -1;
}
