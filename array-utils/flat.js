import { checkArray } from "../helpers/checkArray";
import { reduce } from "./reduce";
import { push } from "./push";
import { len } from "./len";

/**
 * Разглаживает вложенные массивы до указанной глубины.
 *
 * ⚠️ Функция ИММУТАБЕЛЬНАЯ — исходный массив не изменяется.
 *
 * Поведение:
 * - По умолчанию разглаживает на 1 уровень.
 * - `depth` задаёт, сколько уровней вложенности разгладить.
 * - `depth = Infinity` — разглаживает полностью.
 * - `depth = 0` — возвращает копию массива без разглаживания.
 * - Для уже плоского массива возвращается новый массив (копия).
 *
 * @param {Array} arr - массив для разглаживания
 * @param {number} [depth=1] - глубина разглаживания; Infinity — полностью
 * @returns {Array} новый плоский массив
 *
 * @throws {TypeError} если `arr` не массив
 * @throws {TypeError} если `depth` передан и не является числом
 *
 * @example
 * flat([1, [2, 3], 4]);                    // [1, 2, 3, 4]
 * flat([1, [2, [3, [4]]]], 2);             // [1, 2, 3, [4]]
 * flat([1, [2, [3, [4, 5], 6]]], Infinity); // [1, 2, 3, 4, 5, 6]
 * flat([1, [2, 3]], 0);                    // [1, [2, 3]]
 * flat([]);                                // []
 */

export function flat(arr, depth = 1) {
    
  checkArray(arr);

  if (typeof depth !== "number") {
    throw new TypeError("Аргумент depth должен быть числом!");
  }
  const length = len(arr);

  if (depth <= 0) {
    const copy = [];
    for (let i = 0; i < len(arr); i++) {
      push(copy, arr[i]);
    }
    return copy;
  }

  return reduce(
    arr,
    (acc, element) => {
      if (Array.isArray(element)) {
        const flattened = flat(element, depth - 1);
        for (let i = 0; i < len(flattened); i++) {
          push(acc, flattened[i]);
        }
      } else {
        push(acc, element);
      }
      return acc;
    },
    [],
  );
}
