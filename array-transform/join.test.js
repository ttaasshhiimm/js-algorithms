import { describe, test, expect } from "bun:test";
import { join } from "./join";
import { len } from "../array-utils/len";

describe("Тесты своего метода join для массивов p8-l6", () => {
  test("Должна склеить с разделителем по умолчанию (запятая): join([1, 2, 3]) → '1,2,3'", () => {
    const array = [1, 2, 3];
    const result = join(array);
    expect(result).toEqual("1,2,3");
    expect(array).toEqual([1, 2, 3]);
    expect(len(array)).toEqual(3);
  });

  test("Должна склеить с явным разделителем: join([1, 2, 3], '-') → '1-2-3'", () => {
    const array = [1, 2, 3];
    const result = join(array, "-");
    expect(result).toEqual("1-2-3");
    expect(array).toEqual([1, 2, 3]);
    expect(len(array)).toEqual(3);
  });

  test("Должна склеить с пробелом: join(['a', 'b', 'c'], ' ') → 'a b c'", () => {
    const array = ["a", "b", "c"];
    const result = join(array, " ");
    expect(result).toEqual("a b c");
    expect(array).toEqual(["a", "b", "c"]);
    expect(len(array)).toEqual(3);
  });

  test("Должна склеить с пустым разделителем: join(['a', 'b', 'c'], '') → 'abc'", () => {
    const array = ["a", "b", "c"];
    const result = join(array, "");
    expect(result).toEqual("abc");
    expect(array).toEqual(["a", "b", "c"]);
    expect(len(array)).toEqual(3);
  });

  test("Должна вернуть '' для пустого массива", () => {
    const array = [];
    const result = join(array, "");
    expect(result).toEqual("");
    expect(array).toEqual([]);
    expect(len(array)).toEqual(0);
  });

  test("Должна вернуть '' для пустого массива с явным разделителем: join([], '-') → ''", () => {
    const array = [];
    const result = join(array, "-");
    expect(result).toEqual("");
    expect(array).toEqual([]);
    expect(len(array)).toEqual(0);
  });

  test("Должна работать с многосимвольным разделителем: join(['a', 'b'], '--') → 'a--b'", () => {
    const array = ["a", "b"];
    const result = join(array, "--");
    expect(result).toEqual("a--b");
    expect(array).toEqual(["a", "b"]);
    expect(len(array)).toEqual(2);
  });

  test("Должна вернуть строку из одного элемента без разделителя: join([42], ',') → '42'", () => {
    const array = [42];
    const result = join(array, ",");
    expect(result).toEqual("42");
    expect(array).toEqual([42]);
    expect(len(array)).toEqual(1);
  });

  test("Должна работать с null и undefined как элементами: join([1, undefined, null, 3]) → '1,,,3'", () => {
    const array = [1, undefined, null, 3];
    const result = join(array);
    expect(result).toEqual("1,,,3");
    expect(array).toEqual([1, undefined, null, 3]);
    expect(len(array)).toEqual(4);
  });

  test("Должна работать с булевыми значениями: join([1, true, false]) → '1,true,false'", () => {
    const array = [1, true, false];
    const result = join(array);
    expect(result).toEqual("1,true,false");
    expect(array).toEqual([1, true, false]);
    expect(len(array)).toEqual(3);
  });

  test("Должна выбросить TypeError если arr не массив (join('hello'))", () => {
    expect(() => join("hello")).toThrow(TypeError);
  });

  test("Должна выбросить TypeError если separator передан и не строка", () => {
    expect(() => join([1, 2, 3], 2)).toThrow(TypeError);
  });
});
