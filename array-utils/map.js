import { len } from "./len";
import { checkArray } from "../helpers/checkArray";

/**
 * Трансформирует массив: возвращает новый массив из результатов callback.
 *
 * ⚠️ Функция ИММУТАБЕЛЬНАЯ — исходный массив не изменяется.
 *
 * @param {Array} arr - массив для трансформации
 * @param {Function} callback - функция (element, index, array)
 * @returns {Array} новый массив из результатов callback
 * @throws {TypeError} если arr не массив или callback не функция
 */
export function map(arr, callback) {
  
  checkArray(arr);

  if (typeof callback !== "function") {
    throw new TypeError("callback must be a function");
  }

  const length = len(arr);
  const result = [];

  for (let i = 0; i < length; i++) {
    result[i] = callback(arr[i], i, arr);
  }

  return result;
}
