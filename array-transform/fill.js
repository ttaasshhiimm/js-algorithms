import { len } from "../array-utils/len";
import { checkIndexArray } from "../array-utils/helpers/checkIndexArray";

/**
 * Заполняет массив (или его часть) указанным значением.
 *
 * ⚠️ Функция МУТАБЕЛЬНАЯ — изменяет переданный массив на месте.
 *
 * @param {Array} arr - массив (будет изменён)
 * @param {*} value - значение для заполнения
 * @param {number} [start=0] - начальный индекс (включительно)
 * @param {number} [end=len(arr)] - конечный индекс (не включая)
 * @returns {Array} тот же самый массив arr
 */
export function fill(array, value, start = 0, end = len(array)) {

  checkIndexArray(array,start);
  checkIndexArray(array,end);

  const length = len(array);

  if(end>length) {
    end = length;
  }

  if(end<0) {
    end = length - (-end);
  }

  if(start<0) {
    start = -start;    

    if(start>length) {
      start = 0;
    }
  }

  for (let i = start; i < end; i++) {
    array[i] = value;
  }
  return array;
}
