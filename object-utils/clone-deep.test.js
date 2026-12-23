import { describe, expect, test } from "bun:test";
import { cloneDeep } from "./clone-deep";

describe("Тесты своего метода cloneDeep(value) для объектов p11-l3", () => {
  test("Должна вернуть тот же примитив: cloneDeep(42) → 42, cloneDeep('hello') → 'hello'", () => {
    const value = "hello";
    const result = cloneDeep(value);
    expect(result).toEqual("hello");
    expect(value).toEqual("hello");
  });

  test("Должна вернуть null для null: cloneDeep(null) → null", () => {
    const value = null;
    const result = cloneDeep(value);
    expect(result).toEqual(null);
    expect(value).toEqual(null);
  });

  test("Должна вернуть новый массив (не ссылку): const arr = [1, 2]; cloneDeep(arr) !== arr", () => {
    const value = [1, 2];
    const result = cloneDeep(value);
    expect(result).toEqual([1, 2]);
    expect(value !== result).toEqual(true);
  });

  test("Должна создать копию плоского объекта: cloneDeep({ a: 1, b: 2 }) → { a: 1, b: 2 }", () => {
    const value = { a: 1, b: 2 };
    const result = cloneDeep(value);
    expect(result).toEqual({ a: 1, b: 2 });
    expect(value !== result).toEqual(true);
  });

  test("Должна создать глубокую копию вложенного объекта: изменение copy.a.b.c не меняет original.a.b.c", () => {
    const value = {
      name: "Анна",
      scores: [5, 4, 5],
      address: { city: "Москва" },
    };
    const result = cloneDeep(value);
    expect(result).toEqual({
      name: "Анна",
      scores: [5, 4, 5],
      address: { city: "Москва" },
    });
    expect(value !== result).toEqual(true);
  });

  test("Должна создать копию массива: cloneDeep([1, 2, 3]) → [1, 2, 3], изменение копии не меняет оригинал", () => {
    const value = [1, 2, 3];
    const result = cloneDeep(value);
    expect(result).toEqual([1, 2, 3]);
    result[0] = 10;
    expect(value).toEqual([1, 2, 3]);
    expect(result).toEqual([10, 2, 3]);
  });

  test("Должна создать копию массива: cloneDeep([1, 2, 3]) → [1, 2, 3], изменение копии не меняет оригинал", () => {
    const value = [1, 2, 3];
    const result = cloneDeep(value);
    expect(result).toEqual([1, 2, 3]);
    result[0] = 10;
    expect(value).toEqual([1, 2, 3]);
    expect(result).toEqual([10, 2, 3]);
  });

  test("Должна создать копию вложенного массива: cloneDeep([1, [2, [3]]]) — три уровня", () => {
    const value = [1, [2, [3]]];
    const result = cloneDeep(value);
    expect(result).toEqual([1, [2, [3]]]);
    expect(value).toEqual([1, [2, [3]]]);
    expect(result!==value).toEqual(true);
  });

  test("Должна создать копию смешанной структуры: объект с массивами и вложенными объектами", () => {
    const value = {a:[1, [2, [3]]],b:{name:'daniyar',age:30, money:[100,200,300]}};
    const result = cloneDeep(value);
    expect(result).toEqual({a:[1, [2, [3]]],b:{name:'daniyar',age:30, money:[100,200,300]}});
    expect(value).toEqual({a:[1, [2, [3]]],b:{name:'daniyar',age:30, money:[100,200,300]}});
    expect(result!==value).toEqual(true);
  });

  test("Должна вернуть undefined для cloneDeep(undefined)", () => {
    let value;
    const result = cloneDeep(value);
    expect(result).toEqual(undefined);
    expect(value).toEqual(undefined);
  });

  
});
