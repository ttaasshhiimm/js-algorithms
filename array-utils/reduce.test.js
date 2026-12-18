import { describe, test, expect } from "bun:test";
import { reduce } from "./reduce";
import { push } from "./push";

describe("Тесты своего метода reduce(arr, callback,initialValue) для массивов p10-l3", () => {
  test("Должна посчитать сумму без initialValue: reduce([1, 2, 3], (acc, x) => acc + x) → 6", () => {
    const arr = [1, 2, 3];
    const result = reduce(arr, (acc, x) => acc + x);
    expect(result).toEqual(6);
    expect(arr).toEqual([1, 2, 3]);
  });

  test("Должна посчитать сумму с initialValue: reduce([1, 2, 3], (acc, x) => acc + x, 4) → 10", () => {
    const arr = [1, 2, 3];
    const result = reduce(arr, (acc, x) => acc + x, 4);
    expect(result).toEqual(10);
    expect(arr).toEqual([1, 2, 3]);
  });

  test("Должна вернуть initialValue для пустого массива: reduce([], (acc, x) => acc + x, 42) → 42", () => {
    const arr = [];
    const result = reduce(arr, (acc, x) => acc + x, 42);
    expect(result).toEqual(42);
    expect(arr).toEqual([]);
  });

  test("Должна выбросить TypeError для пустого массива без initialValue: reduce([], (acc, x) => acc + x) — используй toThrow()", () => {
    const arr = [];
    expect(() => reduce(arr, (acc, x) => acc + x)).toThrow();
    expect(arr).toEqual([]);
  });

  test("Должна сконкатенировать строки: reduce(['a', 'b', 'c'], (acc, s) => acc + s, '') → 'abc'", () => {
    const arr = ["a", "b", "c"];
    const result = reduce(arr, (acc, x) => acc + x, "");
    expect(result).toEqual("abc");
    expect(arr).toEqual(["a", "b", "c"]);
  });

  test("Должна работать с массивом из одного элемента без initialValue: reduce([42], (acc, x) => acc + x) → 42", () => {
    const arr = [42];
    const result = reduce(arr, (acc, x) => acc + x);
    expect(result).toEqual(42);
    expect(arr).toEqual([42]);
  });

  test("Должна передавать правильные аргументы в callback: acc, element, index, array", () => {
    const arr = [1, 2, 3];
    const calls = [];

    const getEl = (acc, el, i, a) => {
      push(calls, { acc, el, i, a });
      return acc + el;
    };

    const result = reduce(arr, getEl);

    expect(calls).toEqual([
      { acc: 1, el: 2, i: 1, a: [1, 2, 3] },
      { acc: 3, el: 3, i: 2, a: [1, 2, 3] },
    ]);
    expect(result).toBe(6);
    expect(arr).toEqual([1, 2, 3]);
  });

  test("Должна выбросить TypeError если arr не массив", () => {
    expect(() => reduce(1, () => true)).toThrow(TypeError);
    expect(() => reduce("hello", () => true)).toThrow(TypeError);
    expect(() => reduce(null, () => true)).toThrow(TypeError);
  });

  test("Должна выбросить TypeError если callback не функция", () => {
    expect(() => reduce([1, 2], "not a function")).toThrow(TypeError);
    expect(() => reduce([1, 2], 123)).toThrow(TypeError);
    expect(() => reduce([1, 2], null)).toThrow(TypeError);
  });
});
