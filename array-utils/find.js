import { len } from "./len";
import { checkArray } from "./helpers/checkArray";

export function find(arr, callback) {
  checkArray(arr);

  if (typeof callback !== "function") {
    throw new TypeError("callback must be a function");
  }

  const length = len(arr);

  for(let i = 0; i < length; i++) {
    if(callback(arr[i],i,arr)) {
        return arr[i];
    }
  }

  return undefined;
}
