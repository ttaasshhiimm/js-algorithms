import { describe, test, expect } from "bun:test";
import { splice } from "./splice";
import { len } from "./len";

describe("Тесты своего метода splice для массивов p8-l7", () => {
  test("Должна удалить элемент из середины: splice([1, 2, 3, 4], 1, 2) → вернуть [2, 3], массив [1, 4]", () => {
    const array = [1, 2, 3, 4];
    const result = splice(array, 1, 2);
    expect(result).toEqual([2, 3]);
    expect(len(result)).toEqual(2);
    expect(array).toEqual([1, 4]);
  });

  test("Должна удалить с начала: splice([1, 2, 3], 0, 1) → вернуть [1], массив [2, 3]", () => {
    const array = [1, 2, 3];
    const result = splice(array, 0, 1);
    expect(result).toEqual([1]);
    expect(len(result)).toEqual(1);
    expect(array).toEqual([2, 3]);
  });

  test("Должна удалить с конца: splice([1, 2, 3], 2, 1) → вернуть [3], массив [1, 2]", () => {
    const array = [1, 2, 3];
    const result = splice(array, 2, 1);
    expect(result).toEqual([3]);
    expect(len(result)).toEqual(1);
    expect(array).toEqual([1, 2]);
  });

  test("Должна удалить всё от start до конца если deleteCount не передан: splice([1, 2, 3, 4], 2) → вернуть [3, 4], массив [1, 2]", () => {
    const array = [1, 2, 3, 4];
    const result = splice(array, 2);
    expect(result).toEqual([3, 4]);
    expect(len(result)).toEqual(2);
    expect(array).toEqual([1, 2]);
  });

  test("Должна вернуть пустой массив если deleteCount = 0: splice([1, 2, 3], 1, 0) → [], массив не изменился", () => {
    const array = [1, 2, 3];
    const result = splice(array, 1, 0);
    expect(result).toEqual([]);
    expect(len(result)).toEqual(0);
    expect(array).toEqual([1, 2, 3]);
  });

  test("Должна поддерживать отрицательный start: splice([1, 2, 3, 4], -2, 1) → вернуть [3], массив [1, 2, 4]", () => {
    const array = [1, 2, 3, 4];
    const result = splice(array, 2, 1);
    expect(result).toEqual([3]);
    expect(len(result)).toEqual(1);
    expect(array).toEqual([1, 2, 4]);
  });

  test("Должна обрезать deleteCount если он больше оставшихся элементов: splice([1, 2, 3], 1, 5) → вернуть [2, 3], массив [1]", () => {
    const array = [1, 2, 3];
    const result = splice(array, 1, 5);
    expect(result).toEqual([2, 3]);
    expect(len(result)).toEqual(2);
    expect(array).toEqual([1]);
  });

  test("Должна вернуть пустой массив если start >= len: splice([1, 2, 3], 5, 1) → []", () => {
    const array = [1, 2, 3];
    const result = splice(array, 5, 1);
    expect(result).toEqual([]);
    expect(len(result)).toEqual(0);
    expect(array).toEqual([1, 2, 3]);
  });

  test("Должна нормализовать уходящий за границы отрицательный start: splice([1, 2, 3], -10, 1) → вернуть [1], массив [2, 3]", () => {
    const array = [1, 2, 3];
    const result = splice(array, -10, 1);
    expect(result).toEqual([1]);
    expect(len(result)).toEqual(1);
    expect(array).toEqual([2, 3]);
  });

  test("Должна ничего не удалять при отрицательном deleteCount: splice([1, 2, 3], 1, -1) → вернуть [], массив [1, 2, 3]", () => {
    const array = [1, 2, 3];
    const result = splice(array, -1, -1);
    expect(result).toEqual([]);
    expect(len(result)).toEqual(0);
    expect(array).toEqual([1, 2, 3]);
  });

  test("Должна выбросить TypeError если arr не массив (splice('hello'))", () => {
    expect(() => splice("hello", 1, 2)).toThrow(TypeError);
  });

  test("Должна вставить элементы на место удалённых: splice([1, 2, 3], 1, 1, 'a', 'b') → вернуть [2], массив [1, 'a', 'b', 3]", () => {
    const array = [1, 2, 3];
    const result = splice(array, 1, 1, "a", "b");
    expect(result).toEqual([2]);
    expect(len(result)).toEqual(1);
    expect(array).toEqual([1, "a", "b", 3]);
  });

  test("Должна вставить элементы без удаления: splice([1, 2, 3], 1, 0, 'x') → вернуть [], массив [1, 'x', 2, 3]", () => {
    const array = [1, 2, 3];
    const result = splice(array, 1, 0, "x");
    expect(result).toEqual([]);
    expect(len(result)).toEqual(0);
    expect(array).toEqual([1, "x", 2, 3]);
  });

  test("Должна вставить в начало: splice([2, 3], 0, 0, 0, 1) → вернуть [], массив [0, 1, 2, 3]", () => {
    const array = [2, 3];
    const result = splice(array, 0, 0, 0, 1);
    expect(result).toEqual([]);
    expect(len(result)).toEqual(0);
    expect(array).toEqual([0, 1, 2, 3]);
  });

  test("Должна вставить в конец: splice([1, 2], 2, 0, 3, 4) → вернуть [], массив [1, 2, 3, 4]", () => {
    const array = [1, 2];
    const result = splice(array, 2, 0, 3, 4);
    expect(result).toEqual([]);
    expect(len(result)).toEqual(0);
    expect(array).toEqual([1, 2, 3, 4]);
  });

  test("Должна вставить по отрицательному start: splice([1, 2, 3], -1, 0, 'x') → вернуть [], массив [1, 2, 'x', 3]", () => {
    const array = [1, 2, 3];
    const result = splice(array, -1, 0, "x");
    expect(result).toEqual([]);
    expect(len(result)).toEqual(0);
    expect(array).toEqual([1, 2, "x", 3]);
  });

  test("Должна заменить элементы: splice([1, 2, 3], 0, 2, 'a') → вернуть [1, 2], массив ['a', 3]", () => {
    const array = [1, 2, 3];
    const result = splice(array, 0, 2, "a");
    expect(result).toEqual([1, 2]);
    expect(len(result)).toEqual(2);
    expect(array).toEqual(["a", 3]);
  });

  test("Должна удалить 3, вставить 2: splice([1, 2, 3, 4, 5], 1, 3, 'a', 'b') → [2, 3, 4], [1, 'a', 'b', 5]", () => {
    const arr = [1, 2, 3, 4, 5];
    const result = splice(arr, 1, 3, "a", "b");
    expect(result).toEqual([2, 3, 4]);
    expect(arr).toEqual([1, "a", "b", 5]);
  });

  test("Должна удалить всё от start до конца: splice([1, 2, 3, 4], 1) → [2, 3, 4], [1]", () => {
    const arr = [1, 2, 3, 4];
    const result = splice(arr, 1);
    expect(result).toEqual([2, 3, 4]);
    expect(arr).toEqual([1]);
  });

  test("Должна заменить 2 на 2: splice([1, 2, 3, 4], 1, 2, 'a', 'b') → [2, 3], [1, 'a', 'b', 4]", () => {
    const arr = [1, 2, 3, 4];
    const result = splice(arr, 1, 2, "a", "b");
    expect(result).toEqual([2, 3]);
    expect(arr).toEqual([1, "a", "b", 4]);
  });

  test("Должна вставить 3, удалить 1: splice([1, 2, 3], 1, 1, 'a', 'b', 'c') → [2], [1, 'a', 'b', 'c', 3]", () => {
    const arr = [1, 2, 3];
    const result = splice(arr, 1, 1, "a", "b", "c");
    expect(result).toEqual([2]);
    expect(arr).toEqual([1, "a", "b", "c", 3]);
  });

  test("Должна заменить последний элемент: splice([1, 2, 3], 2, 1, 'x') → [3], [1, 2, 'x']", () => {
    const arr = [1, 2, 3];
    const result = splice(arr, 2, 1, "x");
    expect(result).toEqual([3]);
    expect(arr).toEqual([1, 2, "x"]);
  });
  
});
