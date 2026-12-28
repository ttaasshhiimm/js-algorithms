export function checkStringArray(array,string) {
    if(typeof(string)!=='string') {
        throw new TypeError('Аргумент для массива должен быть строкой');
    }
}