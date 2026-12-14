import { describe, test, expect } from "bun:test";
import { findIndex } from "./findIndex";

describe("Тесты своего метода findIndex(arr, callback) для массивов p10-l3", () => {
  test("Должна найти индекс первого подходящего элемента: findIndex([1, 2, 3, 4], x => x > 2) → 2", () => {
    const arr = [1, 2, 3, 4];
    const result = findIndex(arr, (x) => x > 2);
    expect(result).toEqual(2);
    expect(arr).toEqual([1, 2, 3, 4]);
  });

  test("Должна вернуть -1 если элемент не найден: findIndex([1, 2, 3], x => x > 10) → -1", () => {
    const arr = [1, 2, 3];
    const result = findIndex(arr, (x) => x > 10);
    expect(result).toEqual(-1);
    expect(arr).toEqual([1, 2, 3]);
  });

  test("Должна вернуть -1 для пустого массива: findIndex([], () => true) → -1", () => {
    const arr = [];
    const result = findIndex(arr, (x) => x > 10);
    expect(result).toEqual(-1);
    expect(arr).toEqual([]);
  });

  test("Должна остановиться на первом совпадении: findIndex([1, 2, 3, 4], x => x > 1) → 1 (а не 2 или 3)", () => {
    const arr = [1, 2, 3, 4];
    const result = findIndex(arr, (x) => x > 1);
    expect(result).toEqual(1);
    expect(arr).toEqual([1, 2, 3, 4]);
  });

  test("Должна вернуть 0 если первый же элемент подходит: findIndex([5, 7, 3], x => x > 4) → 0", () => {
    const arr = [5, 7, 3];
    const result = findIndex(arr, (x) => x > 4);
    expect(result).toEqual(0);
    expect(arr).toEqual([5,7,3]);
  });

  test("Должна выбросить TypeError если arr не массив", () => {
    expect(() => findIndex(1, () => true)).toThrow(TypeError);
    expect(() => findIndex("hello", () => true)).toThrow(TypeError);
    expect(() => findIndex(null, () => true)).toThrow(TypeError);
  });

  test("Должна выбросить TypeError если callback не функция", () => {
    expect(() => findIndex([1, 2], "not a function")).toThrow(TypeError);
    expect(() => findIndex([1, 2], 123)).toThrow(TypeError);
    expect(() => findIndex([1, 2], null)).toThrow(TypeError);
  });
});
