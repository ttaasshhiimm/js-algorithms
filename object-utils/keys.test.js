import { keys } from "./keys";
import { describe, expect, test } from "bun:test";

describe("Тесты своего метода keys(obj) для объектов p11-l3", () => {
  test("Должна вернуть массив ключей: keys({ a: 1, b: 2, c: 3 }) → ['a', 'b', 'c']", () => {
    const obj = { a: 1, b: 2, c: 3 };
    const result = keys(obj);
    expect(result).toEqual(["a", "b", "c"]);
    expect(obj).toEqual({ a: 1, b: 2, c: 3 });
  });

  test("Должна вернуть пустой массив для пустого объекта: keys({}) → []", () => {
    const obj = {};
    const result = keys(obj);
    expect(result).toEqual([]);
    expect(obj).toEqual({});
  });

  test("Должна вернуть ключи для объекта с одним свойством: keys({ x: 10 }) → ['x']", () => {
    const obj = { x: 10 };
    const result = keys(obj);
    expect(result).toEqual(["x"]);
    expect(obj).toEqual({ x: 10 });
  });

  test("Должна вернуть ключи для объекта с одним свойством: keys({ x: 10 }) → ['x']", () => {
    const obj = { x: 10 };
    const result = keys(obj);
    expect(result).toEqual(["x"]);
    expect(obj).toEqual({ x: 10 });
  });

  test("Унаследованные свойства не должны попадать в результат (добавь свойство в Object.prototype перед вызовом и удали после — для чистоты теста).", () => {
    const obj = { x: 10 };
    Object.prototype.test = "я унаследованное";    
    const result = keys(obj);
    expect(result).toEqual(["x"]);
    expect(obj).toEqual({ x: 10 });
    delete Object.prototype.test;
  });

  test("Должна выбросить TypeError если obj равен null", () => {
    const obj = null;
    expect(() => keys(obj)).toThrow(TypeError);
  });

  test("Должна выбросить TypeError если obj не объект (число, строка, булево значение)", () => {
    expect(() => keys(1000)).toThrow(TypeError);
    expect(() => keys("string")).toThrow(TypeError);
    expect(() => keys(true)).toThrow(TypeError);
  });
});
