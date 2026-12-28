import { len } from "./len";
import { checkArray } from "../helpers/checkArray";

/**
 * Находит первый элемент массива, удовлетворяющий условию callback.
 *
 * ⚠️ Функция ИММУТАБЕЛЬНАЯ — исходный массив не изменяется.
 * Останавливается на первом элементе, для которого callback вернул true.
 *
 * Поведение:
 * - Callback вызывается для каждого элемента с аргументами (элемент, индекс, массив).
 * - Возвращается первый элемент, для которого callback вернул truthy-значение.
 * - Если ни один элемент не подошёл — возвращается undefined.
 * - Для пустого массива возвращается undefined.
 *
 * @param {Array} arr - массив для поиска
 * @param {Function} callback - функция (element, index, array) → boolean
 * @returns {*} первый подходящий элемент, или undefined если не найден
 *
 * @throws {TypeError} если `arr` не массив
 * @throws {TypeError} если `callback` не функция
 *
 * @example
 * find([1, 2, 3, 4], x => x > 2);   // 3
 * find([1, 2, 3], x => x > 10);     // undefined
 * find([], () => true);              // undefined
 */

export function find(arr, callback) {
  checkArray(arr);

  if (typeof callback !== "function") {
    throw new TypeError("callback must be a function");
  }

  const length = len(arr);

  for(let i = 0; i < length; i++) {
    if(callback(arr[i],i,arr)) {
        return arr[i];
    }
  }

  return undefined;
}
