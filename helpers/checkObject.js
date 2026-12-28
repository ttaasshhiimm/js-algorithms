export function checkObject(obj) {
  if(obj === null || typeof obj !== 'object') {
    throw new TypeError('Аргумент должен быть объектом!')
  }
}