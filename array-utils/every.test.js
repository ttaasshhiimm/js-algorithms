import { describe, test, expect } from "bun:test";
import { every } from "./every";

describe("Тесты своего метода every(arr, callback) для массивов p9-l3", () => {
  test("Должна вернуть true если все подходят: every([2, 4, 6], x => x % 2 === 0) → true", () => {
    const arr = [2, 4, 6];
    const result = every(arr, (x) => x % 2 === 0);
    expect(result).toEqual(true);
    expect(arr).toEqual([2, 4, 6]);
  });

  test("Должна вернуть false если хотя бы один не подходит: every([2, 3, 4], x => x % 2 === 0) → false", () => {
    const arr = [2, 3, 6];
    const result = every(arr, (x) => x % 2 === 0);
    expect(result).toEqual(false);
    expect(arr).toEqual([2, 3, 6]);
  });

  test("Должна вернуть true для пустого массива: every([], fn) → true", () => {
    const arr = [];
    const result = every(arr, (x) => x % 2 === 0);
    expect(result).toEqual(true);
    expect(arr).toEqual([]);
  });

  test("Должна остановиться при первом false (ранний выход)", () => {
    const arr = [1, 4, 6];
    let callCount = 0;

    const result = every(arr, (x) => {
      callCount++;
      return x % 2 === 0;
    });

    expect(result).toEqual(false);
    expect(callCount).toEqual(1);
    expect(arr).toEqual([1, 4, 6]);
  });

  test("Должна выбросить TypeError если arr не массив", () => {
    expect(() => every(1, () => true)).toThrow(TypeError);
    expect(() => every("hello", () => true)).toThrow(TypeError);
    expect(() => every(null, () => true)).toThrow(TypeError);
  });

  test("Должна выбросить TypeError если callback не функция", () => {
    expect(() => every([1, 2], "not a function")).toThrow(TypeError);
    expect(() => every([1, 2], 123)).toThrow(TypeError);
    expect(() => every([1, 2], null)).toThrow(TypeError);
  });
});
