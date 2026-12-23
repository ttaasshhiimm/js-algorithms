import { keys } from './keys';
import { values } from './values';
import { cloneDeep } from './clone-deep';
import { isEqualDeep } from './isEqualDeep';

const obj = { name: 'Анна', scores: [5, 4, 5] };

console.log('keys:', keys(obj));
console.log('values:', values(obj));

const copy = cloneDeep(obj);
copy.name = 'Борис';
copy.scores[0] = 3;
console.log('оригинал не изменился:', obj);

console.log('isEqualDeep(obj, copy):', isEqualDeep(obj, copy));
console.log('isEqualDeep(obj, cloneDeep(obj)):', isEqualDeep(obj, cloneDeep(obj)));