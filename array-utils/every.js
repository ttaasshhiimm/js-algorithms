import { len } from "./len";
import { checkArray } from "./helpers/checkArray";

/**
 * Проверяет, удовлетворяют ли ВСЕ элементы массива условию callback.
 *
 * ⚠️ Функция ИММУТАБЕЛЬНАЯ — исходный массив не изменяется.
 * Останавливается на первом элементе, для которого callback вернул false.
 * Для пустого массива возвращает true.
 *
 * @param {Array} arr - массив для проверки
 * @param {Function} callback - функция (element, index, array) → boolean
 * @returns {boolean} true — если все элементы подошли; иначе false
 * @throws {TypeError} если arr не массив или callback не функция
 */
export function every(arr, callback) {
  
  checkArray(arr);

  if (typeof callback !== "function") {
    throw new TypeError("callback must be a function");
  }

  const length = len(arr);

  for (let i = 0; i < length; i++) {
    if (!callback(arr[i], i, arr)) {
      return false;  
    }
  }

  return true;    
}