import { describe, test, expect } from "bun:test";
import { filter } from "./filter";

describe("Тесты своего метода filter(arr, callback) для массивов p9-l3", () => {
  test("Должна отфильтровать чётные: filter([1, 2, 3, 4], x => x % 2 === 0) → [2, 4]", () => {
    const arr = [1, 2, 3, 4];
    const result = filter(arr, (x) => x % 2 === 0);
    expect(result).toEqual([2, 4]);
    expect(arr).toEqual([1, 2, 3, 4]);
  });

  test("Должна вернуть пустой массив если ни один не прошёл: filter([1, 3, 5], x => x > 10) → []", () => {
    const arr = [1, 3, 5];
    const result = filter(arr, (x) => x > 10);
    expect(result).toEqual([]);
    expect(arr).toEqual([1, 3, 5]);
  });

  test("Должна вернуть все элементы если все прошли: filter([2, 4, 6], x => x > 0) → [2, 4, 6]", () => {
    const arr = [2, 4, 6];
    const result = filter(arr, (x) => x > 0);
    expect(result).toEqual([2, 4, 6]);
    expect(arr).toEqual([2, 4, 6]);
  });

  test("Должна вернуть новый массив (исходный не изменился)", () => {
    const arr = [1, 2, 3];
    const result = filter(arr, () => true);

    expect(result !== arr).toBe(true);  
    expect(arr).toEqual([1, 2, 3]);       
  });

  test("Должна вернуть пустой массив для пустого исходного: filter([], fn) → []", () => {
    const arr = [];
    const result = filter(arr, () => true);
    expect(result).toEqual([]);
  });

  test("Должна передать правильные аргументы в callback: (элемент, индекс, массив)", () => {
    const arr = [10, 20];
    const calls = [];

    filter(arr, (el, i, a) => {
      calls.push({ el, i, a });
      return true;
    });

    expect(calls).toEqual([
      { el: 10, i: 0, a: [10, 20] },
      { el: 20, i: 1, a: [10, 20] },
    ]);
  });

  test("Должна выбросить TypeError если arr не массив", () => {
    expect(() => filter(1, () => true)).toThrow(TypeError);
    expect(() => filter("hello", () => true)).toThrow(TypeError);
    expect(() => filter(null, () => true)).toThrow(TypeError);
  });

  test("Должна выбросить TypeError если callback не функция", () => {
    expect(() => filter([1, 2], "not a function")).toThrow(TypeError);
    expect(() => filter([1, 2], 123)).toThrow(TypeError);
    expect(() => filter([1, 2], null)).toThrow(TypeError);
    expect(() => filter([1, 2], undefined)).toThrow(TypeError);
  });
});