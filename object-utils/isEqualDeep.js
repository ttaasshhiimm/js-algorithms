import { len } from "../array-utils/len";
import { keys } from "./keys";

/**
 * Глубоко сравнивает два значения на равенство.
 *
 * ⚠️ Функция ИММУТАБЕЛЬНАЯ — исходные значения не изменяются.
 *
 * Поведение:
 * - Примитивы сравниваются через ===.
 * - null равен только null.
 * - Массивы сравниваются поэлементно (рекурсивно).
 * - Объекты сравниваются по ключам и значениям (рекурсивно).
 * - Значения разных типов не равны.
 * - { x: undefined } и {} — НЕ равны (проверяется наличие ключа).
 *
 * @param {*} first - первое значение
 * @param {*} second - второе значение
 * @returns {boolean} true, если значения глубоко равны
 *
 * @example
 * isEqualDeep(1, 1);                            // true
 * isEqualDeep(1, "1");                          // false
 * isEqualDeep(null, null);                      // true
 * isEqualDeep(null, undefined);                 // false
 * isEqualDeep({ a: 1 }, { a: 1 });              // true
 * isEqualDeep({ a: 1 }, { a: 2 });              // false
 * isEqualDeep([1, 2], [1, 2]);                  // true
 * isEqualDeep({ a: { b: [1, 2] } }, { a: { b: [1, 2] } }); // true
 */
export function isEqualDeep(first, second) {
  
  if (first !== first && second !== second) {
    return true;
  }

  if (first === null || second === null) {
    return false;
  }

  if (typeof first !== "object" || typeof second !== "object") {
    return false;
  }

  if (Array.isArray(first) && Array.isArray(second)) {
    if (len(first) !== len(second)) {
      return false;
    }
    for (let i = 0; i < len(first); i++) {
      if (!isEqualDeep(first[i], second[i])) {
        return false;
      }
    }
    return true;
  }

  if (Array.isArray(first) !== Array.isArray(second)) {
    return false;
  }

  const keysFirst = keys(first);
  const keysSecond = keys(second);

  if (len(keysFirst) !== len(keysSecond)) {
    return false;
  }

  for (let i = 0; i < len(keysFirst); i++) {
    const key = keysFirst[i];
    if (!second.hasOwnProperty(key)) {
      return false;
    }
    if (!isEqualDeep(first[key], second[key])) {
      return false;
    }
  }

  return true;
}