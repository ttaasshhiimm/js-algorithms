import { checkArray } from "./helpers/checkArray";
import { len } from "./len";
import { push } from "./push";

export function filter(arr, callback) {
  checkArray(arr);

  if (typeof callback !== "function") {
    throw new TypeError("callback must be a function");
  }

  const length = len(arr);

  const res = [];

  for (let i = 0; i < length; i++) {
    if (callback(arr[i], i, arr)) {
      push(res, arr[i]);
    }
  }

  return res;
}
