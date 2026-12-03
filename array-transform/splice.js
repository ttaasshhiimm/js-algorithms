import { len } from "../array-utils/len";

/**
 * Удаляет часть массива и возвращает удалённые элементы.
 *
 * ⚠️ Функция МУТАБЕЛЬНАЯ — изменяет исходный массив `arr`
 * (сдвигает хвост влево и удаляет освободившиеся ячейки через delete).
 * Возвращает НОВЫЙ массив удалённых элементов.
 *
 * @param {Array} arr - исходный массив (будет изменён)
 * @param {number} start - начальный индекс (поддержка отрицательных)
 * @param {number} [deleteCount] - сколько удалить; если не передан — до конца
 * @returns {Array} массив удалённых элементов
 */
export function splice(arr, start, deleteCount) {
  const length = len(arr);
  const res = [];

  if (start < 0) start = length + start;
  if (start < 0) start = 0;
  if (start > length) start = length;

  if (deleteCount === undefined) deleteCount = length - start;
  if (deleteCount < 0) deleteCount = 0;
  if (deleteCount > length - start) deleteCount = length - start;

  for (let i = start, j = 0; j < deleteCount; i++, j++) {
    res[j] = arr[i];
  }

  for (let i = start + deleteCount; i < length; i++) {
    arr[i - deleteCount] = arr[i];
  }

  for (let i = length - deleteCount; i < length; i++) {
    delete arr[i];
  }

  return res;
}
