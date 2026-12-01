import { len } from "../array-utils/len";

/**
 * Объединяет два массива в новый массив (не мутирует исходные).
 *
 * @param {Array} arr1 - первый массив
 * @param {Array} arr2 - второй массив
 * @returns {Array} новый массив: сначала элементы arr1, затем arr2
 *
 * @example
 * concat([1, 2], [3, 4]); // [1, 2, 3, 4]
 */

export function concat(arr1, arr2) {
    
  const result = [];
  const length1 = len(arr1); //2
  const length2 = len(arr2); //3

  for (let i = 0; i < length1; i++) {
    result[i] = arr1[i];
  }

  for(let j = length1, i = 0; j <  length1 + length2; j++,i++) {
    result[j] = arr2[i];
  }

  return result;
}
