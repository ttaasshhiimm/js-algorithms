export function cloneDeep(value) {
    
  if (Array.isArray(value)) {
    return [...value];
  } else if (value !== null && typeof value === "object") {
    const copy = {};
    for (const key in value) {
      if (value.hasOwnProperty(key)) {
        copy[key] = cloneDeep(value[key]); 
      }
    }
    return copy;
  } else {
    return value;
  }
}
