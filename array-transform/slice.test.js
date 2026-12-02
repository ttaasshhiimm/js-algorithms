import {describe,test,expect} from 'bun:test';
import { slice } from './slice';
import { len } from '../array-utils/len';


describe("Тесты своего метода slice для массивов p8-l5", () => {
  test("Должна скопировать весь массив: slice([1, 2, 3], 0, 3) → [1, 2, 3]", () => {
    const array = [1, 2, 3];
    const result = slice(array,0,3);
    expect(result).toEqual([1, 2, 3]);
    expect(array).toEqual([1, 2, 3]);
    expect(len(result)).toEqual(3);
    expect(len(array)).toEqual(3);
  });

  test("Должна скопировать часть с середины: slice([1, 2, 3, 4], 1, 3) → [2, 3]", () => {
    const array = [1, 2, 3,4];
    const result = slice(array,1,3);
    expect(result).toEqual([2, 3]);
    expect(array).toEqual([1, 2, 3,4]);
    expect(len(result)).toEqual(2);
    expect(len(array)).toEqual(4);
  });

  test("Должна скопировать от start до конца без end: slice([1, 2, 3, 4], 2) → [3, 4]", () => {
    const array = [1, 2, 3,4];
    const result = slice(array,2);
    expect(result).toEqual([3,4]);
    expect(array).toEqual([1, 2, 3,4]);
    expect(len(result)).toEqual(2);
    expect(len(array)).toEqual(4);
  });

  test("Должна поддерживать отрицательный start: slice([1, 2, 3, 4], -2) → [3, 4]", () => {
    const array = [1, 2, 3,4];
    const result = slice(array,-2);
    expect(result).toEqual([3,4]);
    expect(array).toEqual([1, 2, 3,4]);
    expect(len(result)).toEqual(2);
    expect(len(array)).toEqual(4);
  });

  test("Должна поддерживать отрицательный end: slice([1, 2, 3, 4], 0, -1) → [1, 2, 3]", () => {
    const array = [1, 2, 3,4];
    const result = slice(array,0,-1);
    expect(result).toEqual([1,2,3]);
    expect(array).toEqual([1, 2, 3,4]);
    expect(len(result)).toEqual(3);
    expect(len(array)).toEqual(4);
  });

  test("Должна работать с обоими отрицательными: slice([1, 2, 3, 4], -3, -1) → [2, 3]", () => {
    const array = [1, 2, 3,4];
    const result = slice(array,-3,-1);
    expect(result).toEqual([2,3]);
    expect(array).toEqual([1, 2, 3,4]);
    expect(len(result)).toEqual(2);
    expect(len(array)).toEqual(4);
  });

  test("Должна вернуть пустой массив если start >= end: slice([1, 2, 3], 2, 2) → []", () => {
    const array = [1, 2, 3,4];
    const result = slice(array,2,2);
    expect(result).toEqual([]);
    expect(array).toEqual([1, 2, 3,4]);
    expect(len(result)).toEqual(0);
    expect(len(array)).toEqual(4);
  });

  test("Должна вернуть пустой массив для пустого исходного: slice([], 0, 1) → []", () => {
    const array = [];
    const result = slice(array,0,1);
    expect(result).toEqual([]);
    expect(array).toEqual([]);
    expect(len(result)).toEqual(0);
    expect(len(array)).toEqual(0);
  });

  test("Должна вернуть новый массив, а не ссылку на исходный (проверь !==)", () => {
    const array = [];
    const result = slice(array,0,1);
    expect(result).toEqual([]);
    expect(array).toEqual([]);
    expect(len(result)).toEqual(0);
    expect(len(array)).toEqual(0);
    expect(result!==array).toBe(true);
  });

  test("Должна нормализовать выходящий за границы start: slice([1, 2, 3], 5, 7) → []", () => {
    const array = [1,2,3];
    const result = slice(array,5,7);
    expect(result).toEqual([]);
    expect(array).toEqual([1,2,3]);
    expect(len(result)).toEqual(0);
    expect(len(array)).toEqual(3);
  });

  test("Должна нормализовать end больше длины: slice([1, 2, 3], 0, 10) → [1, 2, 3]", () => {
    const array = [1,2,3];
    const result = slice(array,0,10);
    expect(result).toEqual([1,2,3]);
    expect(array).toEqual([1,2,3]);
    expect(len(result)).toEqual(3);
    expect(len(array)).toEqual(3);
  });

  test("Должна нормализовать уходящий за границы отрицательный start: slice([1, 2, 3], -10, 2) → [1, 2]", () => {
    const array = [1,2,3];
    const result = slice(array,-10,2);
    expect(result).toEqual([1,2]);
    expect(array).toEqual([1,2,3]);
    expect(len(result)).toEqual(2);
    expect(len(array)).toEqual(3);
  });

  test("Должна нормализовать уходящий за границы отрицательный end: slice([1, 2, 3], 0, -10) → []", () => {
    const array = [1,2,3];
    const result = slice(array,0,-10);
    expect(result).toEqual([]);
    expect(array).toEqual([1,2,3]);
    expect(len(result)).toEqual(0);
    expect(len(array)).toEqual(3);
  });

  test("Должна работать с массивом строк", () => {
    const array = ["a","b","c"];
    const result = slice(array,0,2);
    expect(result).toEqual(["a","b"]);
    expect(array).toEqual(["a","b","c"]);
    expect(len(result)).toEqual(2);
    expect(len(array)).toEqual(3);
  });

  test("Должна выбросить TypeError если arr не массив (slice('hello'))",()=>{
      expect(() => slice('hello',1,2)).toThrow(TypeError);
    });

    test("Должна выбросить TypeError если start не число",()=>{
        expect(() => slice([1,2,3],"a",2)).toThrow(TypeError);
     })

     test("Должна выбросить TypeError если end не число",()=>{
        expect(() => slice([1,2,3],1,"a")).toThrow(TypeError);
     }) 
  
});
