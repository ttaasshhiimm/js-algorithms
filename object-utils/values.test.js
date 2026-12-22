import { describe, expect, test } from "bun:test";
import { values } from "./values";

describe("Тесты своего метода values(obj) для объектов p11-l3", () => {
  test("Должна вернуть массив значений: values({ a: 1, b: 2, c: 3 }) → [1, 2, 3]", () => {
    const obj = { a: 1, b: 2, c: 3 };
    const result = values(obj);
    expect(result).toEqual([1, 2, 3]);
    expect(obj).toEqual({ a: 1, b: 2, c: 3 });
  });

  test("Должна вернуть пустой массив для пустого объекта: values({}) → []", () => {
    const obj = {};
    const result = values(obj);
    expect(result).toEqual([]);
    expect(obj).toEqual({});
  });

  test("Должна вернуть значения разных типов: values({ name: 'Анна', age: 25, active: true }) → ['Анна', 25, true]", () => {
    const obj = { name: "Анна", age: 25, active: true };
    const result = values(obj);
    expect(result).toEqual(["Анна", 25, true]);
    expect(obj).toEqual({ name: "Анна", age: 25, active: true });
  });

  test("Должна корректно обрабатывать null и undefined среди значений: values({ a: null, b: undefined }) → [null, undefined]", () => {
    const obj = { a: null, b: undefined };
    const result = values(obj);
    expect(result).toEqual([null, undefined]);
    expect(obj).toEqual({ a: null, b: undefined });
  });

  test("Унаследованные свойства не должны попадать в результат (добавь свойство в Object.prototype перед вызовом и удали после — для чистоты теста).", () => {
    const obj = { x: 10 };
    Object.prototype.test = "я унаследованное";
    delete Object.prototype.test;
    const result = values(obj);
    expect(result).toEqual([10]);
    expect(obj).toEqual({ x: 10 });
  });

  test("Должна выбросить TypeError если obj равен null", () => {
    const obj = null;
    expect(() => values(obj)).toThrow(TypeError);
  });

  test("Должна выбросить TypeError если obj не объект (число, строка, булево значение)", () => {
    expect(() => values(1000)).toThrow(TypeError);
    expect(() => values("string")).toThrow(TypeError);
    expect(() => values(true)).toThrow(TypeError);
  });
});
