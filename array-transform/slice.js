import { checkIndexArray } from "../array-utils/helpers/checkIndexArray";
import { len } from "../array-utils/len";

export function slice(arr, start=0, end=len(arr)) {
  checkIndexArray(arr,start);
  checkIndexArray(arr,end);
  const length = len(arr);
  const newArray = [];

if (start < 0) start = length + start;
if (start < 0) start = 0;
if (start > length) start = length;

if (end < 0) end = length + end;
if (end < 0) end = 0;
if (end > length) end = length;

  for (let i = start, j = 0; i < end && i < length; i++, j++) {
    newArray[j] = arr[i];
  }
  return newArray;
}
