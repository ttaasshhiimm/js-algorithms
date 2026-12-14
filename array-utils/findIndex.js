import { checkArray } from "./helpers/checkArray";
import { len } from "./len";

export function findIndex(arr, callback) {
  checkArray(arr);

  if (typeof callback !== "function") {
    throw new TypeError("callback must be a function");
  }

  const length = len(arr);

  for (let i = 0; i < length; i++) {
    if (callback(arr[i], i, arr)) {
      return i;  
    }
  }

  return -1;
}
