import { describe, expect, test } from "bun:test";
import { entries} from './entries'

describe("Тесты своего метода entries(obj) для объектов p11-l3", () => {

  test("Должна вернуть массив пар: entries({ a: 1, b: 2 }) → [['a', 1], ['b', 2]]", () => {
    const obj = { a: 1, b: 2 };
    const result = entries(obj);
    expect(result).toEqual([['a', 1], ['b', 2]]);
    expect(obj).toEqual({ a: 1, b: 2});
  });

  test("Должна вернуть пустой массив для пустого объекта: entries({}) → []", () => {
    const obj = {};
    const result = entries(obj);
    expect(result).toEqual([]);
    expect(obj).toEqual({});
  });

  test("Должна корректно обрабатывать значения разных типов: числа, строки, null, массивы", () => {
    const obj = {a:1,b:'string',c:null,d:[1,2,3]};
    const result = entries(obj);
    expect(result).toEqual([['a',1],['b','string'],['c',null],['d',[1,2,3]]]);
    expect(obj).toEqual({a:1,b:'string',c:null,d:[1,2,3]});
  });

  test("Унаследованные свойства не должны попадать в результат (добавь свойство в Object.prototype перед вызовом и удали после — для чистоты теста).", () => {
    const obj = { a: 1, b: 2 };
    Object.prototype.test = "я унаследованное";    
    const result = entries(obj);
    expect(result).toEqual([['a', 1], ['b', 2]]);
    expect(obj).toEqual({ a: 1, b: 2 });
    delete Object.prototype.test;
  });

  test("Должна выбросить TypeError если obj равен null", () => {
    const obj = null;
    expect(() => entries(obj)).toThrow(TypeError);
  });

  test("Должна выбросить TypeError если obj не объект (число, строка, булево значение)", () => {
    expect(() => entries(1000)).toThrow(TypeError);
    expect(() => entries("string")).toThrow(TypeError);
    expect(() => entries(true)).toThrow(TypeError);
  });
});
