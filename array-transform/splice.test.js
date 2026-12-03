import { describe, test, expect } from "bun:test";
import { splice } from "./splice";
import { len } from "../array-utils/len";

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

});
