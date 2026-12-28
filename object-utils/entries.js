import { checkObject } from "../helpers/checkObject";
import { keys } from "./keys";
import { push } from "../array-utils/push";
import { len } from "../array-utils/len";

/**
 * Возвращает массив пар [ключ, значение] собственных перечисляемых свойств объекта.
 *
 * ⚠️ Функция ИММУТАБЕЛЬНАЯ — исходный объект не изменяется.
 *
 * Поведение:
 * - Возвращаются пары только для собственных (не унаследованных) свойств.
 * - Каждая пара — массив из двух элементов: [ключ, значение].
 * - Порядок пар соответствует порядку ключей:
 *   целочисленные индексы — по возрастанию,
 *   строковые — в порядке добавления.
 * - Для пустого объекта возвращается пустой массив.
 *
 * @param {Object} obj - объект для получения пар
 * @returns {Array<Array>} массив пар [ключ, значение]
 *
 * @throws {TypeError} если `obj` не является объектом (включая null, число, строку, булево)
 *
 * @example
 * entries({ a: 1, b: 2 });   // [["a", 1], ["b", 2]]
 * entries({});               // []
 * entries([10, 20]);         // [["0", 10], ["1", 20]]
 * entries(null);             // TypeError
 */
export function entries(obj) {
  checkObject(obj);

  const objKeys = keys(obj);
  const arr = [];

  for (let i = 0; i < len(objKeys); i++) {
    const key = objKeys[i];
    push(arr, [key, obj[key]]);
  }

  return arr;
}