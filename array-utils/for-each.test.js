import { describe, test, expect } from "bun:test";
import { forEach } from "./for-each";

describe("Тесты своего метода forEach(arr, callback) для массивов p9-l3", () => {
  test("должна вызвать callback для каждого элемента", () => {
    const calls = [];
    forEach([1, 2, 3], (item, i, arr) => {
      calls.push({ item, i, arr });
    });
    expect(calls).toEqual([
      { item: 1, i: 0, arr: [1, 2, 3] },
      { item: 2, i: 1, arr: [1, 2, 3] },
      { item: 3, i: 2, arr: [1, 2, 3] },
    ]);
  });

  test("Должна не вызывать callback для пустого массива", () => {
    let called = false;
    forEach([], () => {
      called = true;
    });
    expect(called).toEqual(false);
  });

  test("Должна вернуть undefined: forEach([1], () => {}) → undefined", () => {
    const result = forEach([1], () => {});
    expect(result).toEqual(undefined);
  });

  test("Должна выбросить TypeError если arr не массив", () => {
    expect(() => forEach(1, () => {})).toThrow(TypeError);
    expect(() => forEach("hello", () => {})).toThrow(TypeError);
    expect(() => forEach(null, () => {})).toThrow(TypeError);
  });

  test("Должна выбросить TypeError если callback не функция", () => {
    expect(() => forEach([1, 2, 3], "not a function")).toThrow(TypeError);
    expect(() => forEach([1, 2, 3], 123)).toThrow(TypeError);
    expect(() => forEach([1, 2, 3], null)).toThrow(TypeError);
    expect(() => forEach([1, 2, 3], undefined)).toThrow(TypeError);
  });
});