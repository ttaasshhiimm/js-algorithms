import { len } from "./len";
import { checkStringArray } from "../helpers/checkStringArray";

/**
 * Склеивает элементы массива в строку через разделитель.
 *
 * Функция ИММУТАБЕЛЬНАЯ — исходный массив не изменяется.
 *
 * Поведение:
 * - Между элементами вставляется `separator` (после последнего — нет).
 * - Элементы `null` и `undefined` дают пустую строку (а не "null"/"undefined").
 * - Остальные значения приводятся к строке автоматически (42 → "42", true → "true").
 *
 * @param {Array} arr - массив элементов для склеивания
 * @param {string} [separator=","] - разделитель между элементами
 * @returns {string} строка из элементов, разделённых `separator`
 *
 * @throws {TypeError} если `arr` не массив или `separator` не строка
 *
 * @example
 * join([1, 2, 3]);                    // "1,2,3"
 * join([1, 2, 3], "-");               // "1-2-3"
 * join(["a", "b", "c"], " ");         // "a b c"
 * join([1, undefined, null, 3]);      // "1,,,3"
 * join([]);                           // ""
 */
export function join(arr, separator = ",") {
  checkStringArray(arr, separator);
  const length = len(arr);
  let result = "";

  for (let i = 0; i < length; i++) {
    const element = arr[i];
    if (element !== null && element !== undefined) {
      result += element;
    }

    if (i < length - 1) {
      result += separator;
    }
  }

  return result;
}