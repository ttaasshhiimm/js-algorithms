import { push } from "../array-utils/push";
import { checkObject } from "../helpers/checkObjecl";

/**
 * Возвращает массив собственных перечисляемых ключей объекта.
 *
 * ⚠️ Функция ИММУТАБЕЛЬНАЯ — исходный объект не изменяется.
 *
 * Поведение:
 * - Возвращаются только собственные (не унаследованные) ключи.
 * - Порядок ключей: целочисленные индексы — по возрастанию,
 *   строковые — в порядке добавления.
 * - Для пустого объекта возвращается пустой массив.
 * - Для массива возвращаются его индексы в виде строк ("0", "1", ...).
 *
 * @param {Object} obj - объект для получения ключей
 * @returns {Array<string>} массив строковых ключей
 *
 * @throws {TypeError} если `obj` не является объектом (включая null, число, строку, булево)
 *
 * @example
 * keys({ a: 1, b: 2 });   // ["a", "b"]
 * keys({});               // []
 * keys([10, 20]);         // ["0", "1"]
 * keys(null);             // TypeError
 */

export function keys(obj) {
  checkObject(obj);
  const array = [];

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      push(array, key);
    }
  }

  return array;
}
