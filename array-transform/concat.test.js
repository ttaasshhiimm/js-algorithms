import { describe, test, expect } from "bun:test";
import { concat } from "./concat";
import { len } from "../array-utils/len";

describe("Тесты своего метода concat для массивов p8-l4", () => {
  test("Должна объединить два непустых массива: concat([1, 2], [3, 4]) → [1, 2, 3, 4]", () => {
    const array1 = [1, 2];
    const array2 = [3, 4];
    const result = concat(array1, array2);
    expect(result).toEqual([1, 2, 3, 4]);
    expect(array1).toEqual([1, 2]);
    expect(array2).toEqual([3, 4]);
    expect(len(result)).toEqual(4);
  });

  test("Должна вернуть копию первого если второй пуст: concat([1, 2], []) → [1, 2]", () => {
    const array1 = [1, 2];
    const array2 = [];
    const result = concat(array1, array2);
    expect(result).toEqual([1, 2]);
    expect(array1).toEqual([1, 2]);
    expect(array2).toEqual([]);
    expect(len(result)).toEqual(2);
  });

  test("Должна вернуть копию второго если первый пуст: concat([], [3, 4]) → [3, 4]", () => {
    const array1 = [];
    const array2 = [3, 4];
    const result = concat(array1, array2);
    expect(result).toEqual([3, 4]);
    expect(array1).toEqual([]);
    expect(array2).toEqual([3, 4]);
    expect(len(result)).toEqual(2);
  });

  test("Должна вернуть пустой массив для двух пустых: concat([], []) → []", () => {
    const array1 = [];
    const array2 = [];
    const result = concat(array1, array2);
    expect(result).toEqual([]);
    expect(array1).toEqual([]);
    expect(array2).toEqual([]);
    expect(len(result)).toEqual(0);
  });

  test("Должна вернуть новый массив, а не ссылку на исходный: результат concat([1], [2]) не должен быть тем же объектом, что arr1 (проверь !==) Исходный arr1 не должен измениться после вызова Исходный arr2 не должен измениться после вызова", () => {
    const arr1 = [1];
    const arr2 = [2];
    const result = concat(arr1, arr2);
    expect(result).not.toBe(arr1);
    expect(result).not.toBe(arr2);
    expect(arr1).toEqual([1]);
    expect(len(arr1)).toEqual(1);
    expect(arr2).toEqual([2]);
    expect(len(arr2)).toEqual(1);
  });

  test("Должна работать с массивами строк: concat(['a'], ['b', 'c']) → ['a', 'b', 'c']", () => {
    const array1 = ["a"];
    const array2 = ["b","c"];
    const result = concat(array1, array2);
    expect(result).toEqual(["a","b","c"]);
    expect(array1).toEqual(["a"]);
    expect(array2).toEqual(["b","c"]);
    expect(len(result)).toEqual(3);
  });

  test("Должна работать с массивами смешанных типов", () => {
    const array1 = ["a"];
    const array2 = [1,2];
    const result = concat(array1, array2);
    expect(result).toEqual(["a",1,2]);
    expect(array1).toEqual(["a"]);
    expect(array2).toEqual([1,2]);
    expect(len(result)).toEqual(3);
  });

  test("Должна выбросить TypeError если arr1 не массив (concat('hello'))",()=>{
    expect(() => concat('hello',[1,2,3])).toThrow(TypeError);
  });

  test("Должна выбросить TypeError если arr2 не массив (concat('hello'))",()=>{
    expect(() => concat([1,2,3],'hello')).toThrow(TypeError);
  });
});
