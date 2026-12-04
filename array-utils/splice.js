import { len } from "./len";

/**
 * Удаляет и/или вставляет элементы в массив, возвращая удалённые.
 *
 * ⚠️ Функция МУТАБЕЛЬНАЯ — изменяет исходный массив `arr`.
 * Возвращает НОВЫЙ массив удалённых элементов.
 *
 * Поведение:
 * - Удаляет `deleteCount` элементов начиная с индекса `start`.
 * - Вставляет `items` на место удалённых (если переданы).
 * - `start` включается; отрицательные `start` дают обратный индекс
 *   (-1 — последний, -2 — предпоследний и т.д.).
 * - Если `deleteCount` не передан — удаляется всё до конца массива.
 * - Если `deleteCount` больше оставшихся элементов — удаляется сколько есть.
 *
 * @param {Array} arr - исходный массив (будет изменён)
 * @param {number} start - индекс начала изменения (поддержка отрицательных)
 * @param {number} [deleteCount] - сколько элементов удалить; по умолчанию — до конца
 * @param {...*} items - элементы для вставки на место удалённых
 * @returns {Array} новый массив удалённых элементов
 *
 * @example
 * const a = [1, 2, 3, 4];
 * splice(a, 1, 2);           // [2, 3],  a → [1, 4]
 *
 * const b = [1, 2, 3];
 * splice(b, 1, 1, "a", "b"); // [2],     b → [1, "a", "b", 3]
 *
 * const c = [1, 2, 3];
 * splice(c, 1, 0, "x");      // [],      c → [1, "x", 2, 3]
 *
 * const d = [1, 2, 3, 4];
 * splice(d, -2, 1);          // [3],     d → [1, 2, 4]
 */
export function splice(arr, start, deleteCount, ...items) {
  const length = len(arr);
  
  if (start < 0) start = length + start;
  if (start < 0) start = 0;
  if (start > length) start = length;

  if (deleteCount === undefined) deleteCount = length - start;
  if (deleteCount < 0) deleteCount = 0;
  if (deleteCount > length - start) deleteCount = length - start;

  const res = [];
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
