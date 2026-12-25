import { describe, test, expect } from "bun:test";
import { flat } from "./flat";

describe("Тесты своего метода flat(arr, depth) для массивов p10-l3", () => {
  test("Должна разгладить один уровень (глубина по умолчанию): flat([1, [2, 3], 4]) → [1, 2, 3, 4]", () => {
    const arr = [1, [2, 3], 4];
    const result = flat(arr);
    expect(result).toEqual([1, 2, 3, 4]);
    expect(arr).toEqual([1, [2, 3], 4]);
  });

  test("Должна разгладить два уровня: flat([1, [2, [3, [4]]]], 2) → [1, 2, 3, [4]]", () => {
    const arr = [1, [2, [3, [4]]]];
    const result = flat(arr, 2);
    expect(result).toEqual([1, 2, 3, [4]]);
    expect(arr).toEqual([1, [2, [3, [4]]]]);
  });

  test("Должна обрабатывать смешанную вложенность: flat([1, [2], [3, [4]]], 1) → [1, 2, 3, [4]]", () => {
    const arr = [1, [2], [3, [4]]];
    const result = flat(arr, 1);
    expect(result).toEqual([1, 2, 3, [4]]);
    expect(arr).toEqual([1, [2], [3, [4]]]);
  });

  test("Должна разгладить полностью с Infinity: flat([1, [2, [3, [4, 5], 6]]], Infinity) → [1, 2, 3, 4, 5, 6]", () => {
    const arr = [1, [2, [3, [4, 5], 6]]];
    const result = flat(arr, Infinity);
    expect(result).toEqual([1, 2, 3, 4, 5, 6]);
    expect(arr).toEqual([1, [2, [3, [4, 5], 6]]]);
  });

  test("Должна вернуть копию для уже плоского массива: flat([1, 2, 3]) → [1, 2, 3], и исходный !== результат", () => {
    const arr = [1, 2, 3];
    const result = flat(arr);
    expect(result).toEqual([1, 2, 3]);
    expect(arr !== result).toEqual(true);
  });

  test("Должна вернуть пустой массив для пустого: flat([]) → []", () => {
    const arr = [];
    const result = flat(arr);
    expect(result).toEqual([]);
    expect(arr !== result).toEqual(true);
  });

  test("Должна не разглаживать при depth = 0: flat([1, [2, 3]], 0) → [1, [2, 3]]", () => {
    const arr = [1, [2, 3]];
    const result = flat(arr, 0);
    expect(result).toEqual([1, [2, 3]]);
    expect(arr !== result).toEqual(true);
  });

  test("Должна выбросить TypeError если arr не массив", () => {
    expect(() => flat(1, 1)).toThrow(TypeError);
    expect(() => flat("hello", 1)).toThrow(TypeError);
    expect(() => flat(null, 1)).toThrow(TypeError);
  });

  test("Должна выбросить TypeError если depth передан и не число", () => {
    expect(() => flat([1, 2, 3], [1, 2])).toThrow(TypeError);
    expect(() => flat([1, 2, 3], "hello")).toThrow(TypeError);
    expect(() => flat([1, 2, 3], { age: 22 })).toThrow(TypeError);
  });
});
