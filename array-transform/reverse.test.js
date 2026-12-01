import { describe, test, expect } from "bun:test";
import { reverse } from "./reverse";
import { len } from "../array-utils/len";

describe("Тесты своего метода reverse для массивов p8-l3", () => {
  test("Должна перевернуть массив из нечётного числа элементов: reverse([1, 2, 3]) → [3, 2, 1]", () => {
    const array = [1, 2, 3];
    expect(reverse(array)).toEqual([3, 2, 1]);
    expect(len(array)).toEqual(3);
  });

  test("Должна перевернуть массив из чётного числа элементов: reverse([1, 2, 3, 4]) → [4, 3, 2, 1]", () => {
    const array = [1, 2, 3,4];
    expect(reverse(array)).toEqual([4,3, 2, 1]);
    expect(len(array)).toEqual(4);
  });

  test("Должна перевернуть массив из двух элементов: reverse([1, 2]) → [2, 1]", () => {
    const array = [1, 2];
    expect(reverse(array)).toEqual([2, 1]);
    expect(len(array)).toEqual(2);
  });

  test("Должна вернуть тот же массив (проверь ===)", () => {
    const array = [1, 2, 3, 4];
    const result = reverse(array);
    expect(result === array).toBe(true);
    expect(len(array)).toEqual(4);
  });

  test("Должна перевернуть массив из одного элемента: reverse([42]) → [42]", () => {
    const array = [42];
    expect(reverse(array)).toEqual([42]);
    expect(len(array)).toEqual(1);
  });

  test("Должна вернуть пустой массив без изменений: reverse([]) → []", () => {
    const array = [];
    expect(reverse(array)).toEqual([]);
    expect(len(array)).toEqual(0);
  });

  test("Должна работать с массивом строк: reverse(['a', 'b', 'c']) → ['c', 'b', 'a']", () => {
    const array = ['a','b','c'];
    expect(reverse(array)).toEqual(['c', 'b', 'a']);
    expect(len(array)).toEqual(3);
  });

  test("Должна работать с массивом смешанных типов: reverse([1, 'two', null]) → [null, 'two', 1]", () => {
    const array = [1, 'two', null];
    expect(reverse(array)).toEqual([null, 'two', 1]);
    expect(len(array)).toEqual(3);
  });

  test("Двойной reverse должен восстановить исходный порядок: const a = [1, 2, 3] reverse(reverse(a)); → a снова [1, 2, 3]", () => {
    const array = [1, 2, 3];
    reverse(array);
    expect(reverse(array)).toEqual([1,2,3]);
    expect(len(array)).toEqual(3);
  });

  test("Должна выбросить TypeError если arr не массив (reverse('hello'))",()=>{
        expect(() => reverse('hello')).toThrow(TypeError);
     });  
});