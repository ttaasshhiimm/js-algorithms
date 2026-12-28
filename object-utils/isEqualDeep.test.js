import { describe, expect, test } from "bun:test";
import { isEqualDeep } from "./isEqualDeep";

describe("Тесты своего метода isEqualDeep(a, b) для объектов p11-l3", () => {
    
  test("Должна вернуть true для одинаковых чисел: isEqualDeep(1, 1) → true", () => {
    const first = 1;
    const second = 1;
    const result = isEqualDeep(first, second);
    expect(result).toEqual(true);
  });

  test("Должна вернуть false для разных типов: isEqualDeep(1, '1') → false", () => {
    const first = 1;
    const second = "1";
    const result = isEqualDeep(first, second);
    expect(result).toEqual(false);
  });

  test("Должна вернуть true для двух null: isEqualDeep(null, null) → true", () => {
    const first = null;
    const second = null;
    const result = isEqualDeep(first, second);
    expect(result).toEqual(true);
  });

  test("Должна вернуть false для null и undefined: isEqualDeep(null, undefined) → false", () => {
    const first = null;
    const second = undefined;
    const result = isEqualDeep(first, second);
    expect(result).toEqual(false);
  });

  test("Должна вернуть true для одинаковых плоских объектов: isEqualDeep({ a: 1, b: 2 }, { a: 1, b: 2 }) → true", () => {
    const first = { a: 1, b: 2 };
    const second = { a: 1, b: 2 };
    const result = isEqualDeep(first, second);
    expect(result).toEqual(true);
  });

  test("Должна вернуть false для объектов с разными значениями: isEqualDeep({ a: 1 }, { a: 2 }) → false", () => {
    const first = { a: 1 };
    const second = { a: 2 };
    const result = isEqualDeep(first, second);
    expect(result).toEqual(false);
  });

  test("Должна вернуть false для объектов с разным количеством ключей: isEqualDeep({ a: 1 }, { a: 1, b: 2 }) → false", () => {
    const first = { a: 1 };
    const second = { a: 1, b: 2 };
    const result = isEqualDeep(first, second);
    expect(result).toEqual(false);
  });

  test("Должна вернуть true для глубоко вложенных одинаковых структур: isEqualDeep({ a: { b: [1, 2] } }, { a: { b: [1, 2] } }) → true", () => {
    const first = { a: { b: [1, 2] } };
    const second = { a: { b: [1, 2] } };
    const result = isEqualDeep(first, second);
    expect(result).toEqual(true);
  });

  test("Должна вернуть false для глубоко вложенных разных структур: isEqualDeep({ a: { b: [1, 2] } }, { a: { b: [1, 3] } }) → false", () => {
    const first = { a: { b: [1, 2] } };
    const second = { a: { b: [1, 3] } };
    const result = isEqualDeep(first, second);
    expect(result).toEqual(false);
  });

  test("Должна вернуть true для одинаковых массивов: isEqualDeep([1, 2, 3], [1, 2, 3]) → true", () => {
    const first = [1, 2, 3];
    const second = [1, 2, 3];
    const result = isEqualDeep(first, second);
    expect(result).toEqual(true);
  });

  test("Должна вернуть false для массивов разной длины: isEqualDeep([1, 2], [1, 2, 3]) → false", () => {
    const first = [1, 2];
    const second = [1, 2, 3];
    const result = isEqualDeep(first, second);
    expect(result).toEqual(false);
  });

  test("Должна вернуть false для массива и объекта: isEqualDeep([], {}) → false", () => {
    const first = [];
    const second = {};
    const result = isEqualDeep(first, second);
    expect(result).toEqual(false);
  });

  test("Должна вернуть false для { x: undefined } и {} (проверка что свойство существует, а не просто undefined)", () => {
    const first = { x: undefined };
    const second = {};
    const result = isEqualDeep(first, second);
    expect(result).toEqual(false);
  });

  test("Должна вернуть true для { x: undefined } и { x: undefined }", () => {
    const first = { x: undefined };
    const second = { x: undefined };
    const result = isEqualDeep(first, second);
    expect(result).toEqual(true);
  });
});