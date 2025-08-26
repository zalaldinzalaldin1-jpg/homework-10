function mashhurTillar(countriesSet, count) {
  const countriesArray = Array.from(countriesSet);
  const sorted = countriesArray.sort((a, b) => {

    const aKey = Object.keys(a)[0];
    const bKey = Object.keys(b)[0];
    return b[bKey] - a[aKey];
  });
  return sorted.slice(0, count);
}

let countries = new Set([
  { Russian: 9 },
  { English: 91 },
  { French: 45 },
  { Spanish: 24 },
  { Portuguese: 9 },
  { Dutch: 8 },
  { German: 7 },
  { Arabic: 25 },
  { Chinese: 5 },
  { Swahili: 4 },
  { Serbian: 4 }
]);

console.log(mashhurTillar(countries, 3));
