import { len } from "./len";
import { checkArray } from "../helpers/checkArray";

/**
 * Вызывает callback для каждого элемента массива.
 *
 * ⚠️ Функция ИММУТАБЕЛЬНАЯ — исходный массив не изменяется.
 * Возвращает undefined.
 *
 * @param {Array} arr - массив для перебора
 * @param {Function} callback - функция (element, index, array)
 * @returns {undefined}
 */

export function forEach(arr, callback) {
  
  checkArray(arr);

  if (typeof callback !== "function") {
    throw new TypeError("callback must be a function");
  }

  const length = len(arr);

  for (let i = 0; i < length; i++) {
    callback(arr[i], i, arr);
  }
}
