import { describe, test, expect } from "bun:test";
import { map } from "./map";

describe("Тесты своего метода map(arr, callback) для массивов p9-l3", () => {
  test("Должна удвоить числа: map([1, 2, 3], x => x * 2) → [2, 4, 6]", () => {
    const arr = [1, 2, 3];
    const result = map(arr, (x) => x * 2);
    expect(result).toEqual([2, 4, 6]);
    expect(arr).toEqual([1, 2, 3]);
  });

  test("Должна вернуть новый массив (исходный не изменился)", () => {
    const arr = [1, 2, 3];
    const result = map(arr, (x) => x);
    expect(result !== arr).toBe(true);
    expect(arr).toEqual([1, 2, 3]);
  });

  test("Должна вернуть пустой массив для пустого исходного: map([], fn) → []", () => {
    const arr = [];
    const result = map(arr, (x) => x);
    expect(result).toEqual([]);
  });

  test("Должна передать правильные аргументы в callback", () => {
    const calls = [];
    map([10, 20], (el, i, arr) => {
      calls.push({ el, i });
      return el;
    });
    expect(calls).toEqual([
      { el: 10, i: 0 },
      { el: 20, i: 1 },
    ]);
  });

  test("Должна работать с преобразованием типов: map([1, 2], x => String(x)) → ['1', '2']", () => {
    const arr = [1, 2];
    const result = map(arr, (x) => String(x));
    expect(result).toEqual(["1", "2"]);
  });
});
