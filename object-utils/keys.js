import { push } from "../array-utils/push";
import { checkObject } from "../helpers/checkObjecl";

export function keys(obj) {
  checkObject(obj);
  const array = [];

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      push(array, key);
    }
  }

  return array;
}
