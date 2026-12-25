import { checkArray } from "../helpers/checkArray";
import { len } from "./len";

/**
 * Сворачивает массив в одно значение с помощью callback.
 *
 * ⚠️ Функция ИММУТАБЕЛЬНАЯ — исходный массив не изменяется.
 *
 * Поведение:
 * - Callback вызывается с аргументами (аккумулятор, элемент, индекс, массив).
 * - Callback возвращает новое значение аккумулятора.
 * - Если `initialValue` передан — аккумулятор начинается с него, обход с индекса 0.
 * - Если `initialValue` не передан — аккумулятор начинается с первого элемента,
 *   обход со второго элемента (индекса 1).
 * - Если массив пуст и `initialValue` не передан — выбрасывается TypeError.
 *
 * @param {Array} arr - массив для свёртки
 * @param {Function} callback - функция (accumulator, element, index, array) → newAccumulator
 * @param {*} [initialValue] - начальное значение аккумулятора
 * @returns {*} итоговое значение аккумулятора
 *
 * @throws {TypeError} если `arr` не массив
 * @throws {TypeError} если `callback` не функция
 * @throws {TypeError} если массив пуст и `initialValue` не передан
 *
 * @example
 * reduce([1, 2, 3], (acc, x) => acc + x, 10);   // 16
 * reduce([1, 2, 3], (acc, x) => acc + x);        // 6
 * reduce([2, 3, 4], (acc, x) => acc * x, 1);     // 24
 * reduce(["a", "b", "c"], (acc, x) => acc + x, ""); // "abc"
 */

export function reduce(arr, callback, initialValue) {
    
  checkArray(arr);

  if (typeof callback !== "function") {
    throw new TypeError("callback must be a function");
  }

  const length = len(arr);

  if (arguments.length < 3 && length === 0) {
    throw new TypeError("Функция с пустым массивом и нет стартового значения!");
  }

  let result = 0;
  let index = 0;

  if (arguments.length >= 3) {
    result = initialValue;
  } else {
    result = arr[0];
    index = 1;
  }

  for (let i = index; i < length; i++) {
    result = callback(result, arr[i], i, arr);
  }
  return result;
}
