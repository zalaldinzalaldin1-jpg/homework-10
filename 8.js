const harfArray = [
  ["A", 100],
  ["B", 14],
  ["C", 9],
  ["D", 28],
  ["E", 145],
  ["F", 12],
  ["G", 3],
  ["H", 10],
  ["I", 200],
  ["J", 100],
  ["K", 114],
  ["L", 100],
  ["M", 25],
  ["N", 450],
  ["O", 80],
  ["P", 2],
  ["Q", 12],
  ["R", 400],
  ["S", 113],
  ["T", 405],
  ["U", 11],
  ["V", 10],
  ["W", 10],
  ["X", 3],
  ["Y", 210],
  ["Z", 23],
];
const scores = new Map(harfArray);

function ismBahosi(name) {
  let totalScore = 0;
  for (let char of name.toUpperCase()) {
    if (scores.has(char)) {
      totalScore += scores.get(char);
    }
  }

  console.log(`natija: ${totalScore}`);
  return totalScore;
}

ismBahosi("Ali"); 
ismBahosi("Jalaliddin")
