function removeEntry(obj, itemToRemove) {
  const newObj = { ...obj }; 
  delete newObj[itemToRemove];
  return newObj; 
}

console.log(removeEntry({ piano: 300, tv: 100, skate: 50 }, "skate"));
console.log(removeEntry({ mirror: 500, painting: 1 }, "mirror"));