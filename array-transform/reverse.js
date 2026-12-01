import { len } from "../array-utils/len";

/**
 * Переворачивает массив на месте (in-place).
 *
 * ⚠️ Функция МУТАБЕЛЬНАЯ — изменяет переданный массив `arr`
 * и возвращает ссылку на тот же самый объект (result === arr).
 *
 * Алгоритм: два указателя, движущиеся навстречу друг другу.
 * На каждом шаге элементы под указателями меняются местами
 * через временную переменную `temp`, после чего левый указатель
 * сдвигается вправо, а правый — влево. Цикл продолжается,
 * пока указатели не встретятся (i < length / 2).
 *
 * @param {Array} arr - массив, который нужно перевернуть (будет изменён)
 * @returns {Array} тот же самый массив `arr` с элементами в обратном порядке
 *
 * @example
 * const a = [1, 2, 3];
 * reverse(a);       // возвращает [3, 2, 1]
 * console.log(a);   // [3, 2, 1] — исходный массив изменён
 *
 * @example
 * const b = [1, 2, 3, 4];
 * const result = reverse(b);
 * console.log(result === b); // true
 */

export function reverse(arr) {

  const length = len(arr);

  for (let i = 0; i < length / 2; i++) {
    const j = length - 1 - i;
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }

  return arr;
}
