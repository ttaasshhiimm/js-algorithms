import { describe, test, expect } from "bun:test";
import { fill } from "./fill";
import { len } from "../array-utils/len";

describe("Тесты своего метода fill для массивов p8-l2", () => {
  test("Должна заполнить весь массив: fill([1, 2, 3], 0) → массив [0, 0, 0]", () => {
    const array = [1, 2, 3];
    expect(fill(array, 0)).toEqual([0, 0, 0]);
    expect(len(array)).toEqual(3);
  });

  test("Должна заполнить от начального индекса и до конца: fill([1, 2, 3], 0, 1) → массив [1, 0, 0]", () => {
    const array = [1, 2, 3];
    expect(fill(array, 0, 1)).toEqual([1, 0, 0]);
    expect(len(array)).toEqual(3);
  });

  test("Должна заполнить часть от start до end: fill([1, 2, 3, 4], '*', 1, 3) → [1, '*', '*', 4]", () => {
    const array = [1, 2, 3, 4];
    expect(fill(array, "*", 1, 3)).toEqual([1, "*", "*", 4]);
    expect(len(array)).toEqual(4);
  });

  test("Должна обработать end больше длины: fill([1, 2, 3, 4], '*', 1, 7) → [1, '*', '*', '*']", () => {
    const array = [1, 2, 3, 4];
    expect(fill(array, "*", 1, 7)).toEqual([1, "*", "*", "*"]);
    expect(len(array)).toEqual(4);
  });

  test("Должна вернуть тот же массив (проверь === между переданным массивом и возвращённым)", () => {
    const array = [1, 2, 3, 4];
    const result = fill(array, 0);
    expect(result === array).toBe(true);
    expect(len(array)).toEqual(4);
  });

  test("Должна работать с пустым массивом: fill([], 5) → []", () => {
    const array = [];
    expect(fill(array, 5)).toEqual([]);
    expect(len(array)).toEqual(0);
  });

  test("Должна ничего не менять если start >= end: fill([1, 2, 3], 0, 2, 1) → [1, 2, 3]", () => {
    const array = [1,2,3];
    expect(fill(array, 0,2,1)).toEqual([1,2,3]);
    expect(len(array)).toEqual(3);
  });

  test("Должна поддерживать отрицательный start: fill([1, 2, 3, 4], '*', -2) → [1, 2, '*', '*']", () => {
    const array = [1,2,3,4];
    expect(fill(array, "*",-1)).toEqual([1,"*","*","*"]);
    expect(len(array)).toEqual(4);
  });

  test("Должна поддерживать отрицательный end: fill([1, 2, 3, 4], '*', 0, -1) → ['*', '*', '*', 4]", () => {
    const array = [1,2,3,4];
    expect(fill(array, "*",0,-1)).toEqual(["*","*","*",4]);
    expect(len(array)).toEqual(4);
  });

  test("Должна обрабатывать отрицательный start больше len: fill([1, 2, 3, 4], '*', -5) → ['*', '*', '*', '*']", () => {
    const array = [1,2,3,4];
    expect(fill(array, "*",-5)).toEqual(["*","*","*","*"]);
    expect(len(array)).toEqual(4);
  });

  test("Должна работать с start и end по умолчанию: fill([1, 2, 3], 'a') → ['a', 'a', 'a']", () => {
    const array = [1,2,3,4];
    expect(fill(array, "a")).toEqual(["a","a","a","a"]);
    expect(len(array)).toEqual(4);
  });

  test("Должна нормализовать start > len: fill([1, 2], 5, 5) → [1, 2] (без изменений)", () => {
    const array = [1,2];
    expect(fill(array, 5,5)).toEqual([1,2]);
    expect(len(array)).toEqual(2);
  });

  test("Должна нормализовать отрицательный start, уходящий за границу: fill([1, 2, 3], '*', -10, 2) → ['*', '*', 3]", () => {
    const array = [1,2,3];
    expect(fill(array, "*",-10,2)).toEqual(["*","*",3]);
    expect(len(array)).toEqual(3);
  });

  test("Должна нормализовать отрицательный end, уходящий за границу: fill([1, 2, 3, 4], '*', 0, -5) → [1, 2, 3, 4] (без изменений)", () => {
    const array = [1,2,3,4];
    expect(fill(array, "*",0,-5)).toEqual([1,2,3,4]);
    expect(len(array)).toEqual(4);
  });

  test("Должна выбросить TypeError если arr не массив (fill('hello', 1))",()=>{
      expect(() => fill('hello',1)).toThrow(TypeError);
   });

   test("Должна выбросить TypeError если start, end не числа",()=>{
      expect(() => fill([1,2,3],"*","a",2)).toThrow(TypeError);
      expect(() => fill([1,2,3],"*",0,"a")).toThrow(TypeError);
   })

});
