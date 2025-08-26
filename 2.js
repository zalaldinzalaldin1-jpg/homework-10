const students = new Set([
  { name: "Alice", scores: [90, 85, 92] },
  { name: "Bob", scores: [75, 80, 85] },
  { name: "Charlie", scores: [90, 95, 85] },
  { name: "Jack", scores: [100, 100, 100] }
]);
const studentArray = Array.from(students);
const studentsWithAvg = studentArray.map(student => {
  const avg = student.scores.reduce((a, b) => a + b, 0) / student.scores.length;
  return { name: student.name, average: avg };
});
const maxAverage = Math.max(...studentsWithAvg.map(s => s.average));
const topStudents = studentsWithAvg.filter(s => s.average === maxAverage);
console.log(topStudents);
