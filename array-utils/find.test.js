import { describe, test, expect } from "bun:test";
import { find } from "./find";
import { push } from "./push";

describe("Тесты своего метода find(arr, callback) для массивов p10-l3", () => {
  test("Должна найти первый подходящий элемент: find([1, 2, 3, 4], x => x > 2) → 3", () => {
    const arr = [1, 2, 3, 4];
    const result = find(arr, (x) => x > 2);
    expect(result).toEqual(3);
    expect(arr).toEqual([1, 2, 3, 4]);
  });

  test("Должна вернуть undefined если элемент не найден: find([1, 2, 3], x => x > 10) → undefined", () => {
    const arr = [1, 2, 3];
    const result = find(arr, (x) => x > 10);
    expect(result).toEqual(undefined);
    expect(arr).toEqual([1, 2, 3]);
  });

  test("Должна вернуть undefined для пустого массива: find([], () => true) → undefined", () => {
    const arr = [];
    const result = find(arr, (x) => x > 10);
    expect(result).toEqual(undefined);
    expect(arr).toEqual([]);
  });

  test("Должна остановиться на первом совпадении: find([1, 2, 3, 4], x => x > 1) → 2 (а не 3 или 4)", () => {
    const arr = [1, 2, 3, 4];
    const result = find(arr, (x) => x > 1);
    expect(result).toEqual(2);
    expect(arr).toEqual([1, 2, 3, 4]);
  });

  test("Должна передавать правильные аргументы в callback (el, i, arr) => {...}", () => {
    const arr = [1, 2, 3, 4];
    const calls = [];
    const getEl = (el, i, arr) => {
      push(calls, { el, i, arr });
      return el > 1;
    };

    const result = find(arr, getEl);
    expect(calls).toEqual([{ el: 1, i: 0, arr: [1, 2, 3, 4] }, { el: 2, i: 1, arr: [1, 2, 3, 4] }]);
    expect(result).toEqual(2);
    expect(arr).toEqual([1, 2, 3, 4]);
  });

  test("Должна выбросить TypeError если arr не массив", () => {
    expect(() => find(1, () => true)).toThrow(TypeError);
    expect(() => find("hello", () => true)).toThrow(TypeError);
    expect(() => find(null, () => true)).toThrow(TypeError);
  });

  test("Должна выбросить TypeError если callback не функция", () => {
    expect(() => find([1, 2], "not a function")).toThrow(TypeError);
    expect(() => find([1, 2], 123)).toThrow(TypeError);
    expect(() => find([1, 2], null)).toThrow(TypeError);
  });
});
