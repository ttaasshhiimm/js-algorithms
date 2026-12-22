import { checkArray } from "../helpers/checkArray";

/**
 * Возвращает количество элементов в массиве.
 * Подсчёт ведётся вручную, без использования .length.
 * Корректно работает с массивами, содержащими undefined и null
 * (они считаются элементами), но не с «дырами» (sparse-массивами).
 *
 * @param {Array} array — массив, длину которого нужно посчитать
 * @returns {number} — количество элементов в массиве (0 для пустого)
 *
 * @example
 *   len([]);                        // 0
 *   len([1, 2, 3]);                 // 3
 *   len([1, undefined, null, 3]);   // 4
 */
export function len(array) {
  checkArray(array);

  let count = 0;
  for (const i in array) {
    if (array.hasOwnProperty(i)) {
      count++;
    }
  }
  return count;
}
