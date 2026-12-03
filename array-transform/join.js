import { len } from "../array-utils/len";
import { checkStringArray } from "../array-utils/helpers/checkStringArray";

export function join(arr, separator = ",") {
  const length = len(arr);
  checkStringArray(arr,separator);
  let result = "";

  for (let i = 0; i < length; i++) {
    if (i > 0) {
      result += separator;
    }

    const element = arr[i];
    if (element !== null && element !== undefined) {
      result += element;
    }
  }

  return result;
}
