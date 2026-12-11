import { describe, test, expect } from "bun:test";
import { findIndex } from "./findIndex";

describe("Тесты своего метода findIndex(arr, callback) для массивов p10-l3", () => {
  test("Должна вернуть true если все подходят: every([2, 4, 6], x => x % 2 === 0) → true", () => {
    const arr = [2, 4, 6];
    const result = findIndex(arr, (x) => x % 2 === 0);
    expect(result).toEqual(true);
    expect(arr).toEqual([2, 4, 6]);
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
