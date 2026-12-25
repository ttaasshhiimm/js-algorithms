import { describe, test, expect } from "bun:test";
import { some } from "./some";

describe("Тесты своего метода some(arr, callback) для массивов p9-l3", () => {
  test("Должна вернуть true если хотя бы один подходит: some([1, 2, 3], x => x > 2) → true", () => {
    const arr = [1, 2, 3];
    const result = some(arr, (x) => x > 2);
    expect(result).toBe(true);
    expect(arr).toEqual([1, 2, 3]);
  });

  test("Должна вернуть false если ни один не подходит: some([1, 2, 3], x => x > 10) → false", () => {
    const arr = [1, 2, 3];
    const result = some(arr, (x) => x > 10);
    expect(result).toBe(false);
  });

  test("Должна вернуть false для пустого массива: some([], fn) → false", () => {
    const result = some([], () => true);
    expect(result).toBe(false);
  });

  test("Должна остановиться при первом true (ранний выход)", () => {
    let callCount = 0;
    const result = some([5, 10, 15], (x) => {
      callCount++;
      return x % 5 === 0;
    });
    expect(result).toBe(true);
    expect(callCount).toBe(1);   
  });

  test("Должна выбросить TypeError если arr не массив", () => {
    expect(() => some(1, () => true)).toThrow(TypeError);
    expect(() => some("hello", () => true)).toThrow(TypeError);
    expect(() => some(null, () => true)).toThrow(TypeError);
  });

  test("Должна выбросить TypeError если callback не функция", () => {
    expect(() => some([1, 2], "not a function")).toThrow(TypeError);
    expect(() => some([1, 2], 123)).toThrow(TypeError);
    expect(() => some([1, 2], null)).toThrow(TypeError);
  });
});