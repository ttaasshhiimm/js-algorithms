import { len } from "../array-utils/len";

/**
 * Удаляет и/или вставляет элементы в исходный массив.
 *
 * ⚠️ Функция МУТАБЕЛЬНАЯ — изменяет исходный массив `arr`
 * (сдвигает хвост, удаляет освободившиеся ячейки через delete,
 * записывает вставленные элементы).
 * Возвращает НОВЫЙ массив удалённых элементов.
 *
 * @param {Array} arr - исходный массив (будет изменён)
 * @param {number} start - начальный индекс (поддержка отрицательных)
 * @param {number} [deleteCount] - сколько удалить; если не передан — до конца
 * @param {...*} items - элементы для вставки
 * @returns {Array} массив удалённых элементов
 */
export function splice(arr, start, deleteCount, ...items) {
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

  const itemsCount = len(items);
  const difference = itemsCount - deleteCount;

  if (difference > 0) {
    for (let i = length - 1; i >= start + deleteCount; i--) {
      arr[i + difference] = arr[i];
    }
  } else if (difference < 0) {
    for (let i = start + deleteCount; i < length; i++) {
      arr[i + difference] = arr[i];
    }
    for (let i = length - 1; i >= length + difference; i--) {
      delete arr[i];
    }
  }

  for (let i = 0; i < itemsCount; i++) {
    arr[start + i] = items[i];
  }

  return res;
}
