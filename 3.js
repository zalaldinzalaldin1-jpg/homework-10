function hodimlarMaoshi(employees) {
  if (employees.size === 0) {
    throw new Error("hodimlar royxati bosh.");
  }
  const departments = {
    HR: [],
    IT: []
  };
  for (let employee of employees) {
    const { department, salary } = employee;
    if (department === "HR" || department === "IT") {
      departments[department].push(salary);
    }
  }
  const averages = [];

  for (let dept in departments) {
    const salaries = departments[dept];
    if (salaries.length > 0) {
      const total = salaries.reduce((sum, s) => sum + s, 0);
      const average = Math.round(total / salaries.length);
      averages.push({ department: dept, average });
    }
  }

  averages.sort((a, b) => b.average - a.average);
  return [averages[0]];
}
const employees = new Set([
  { name: "John", salary: 50000, department: "IT" },
  { name: "Jane", salary: 60000, department: "HR" },
  { name: "Bob", salary: 55000, department: "IT" },
  { name: "Sophie", salary: 75000, department: "HR" },
  { name: "Mike", salary: 65000, department: "IT" },
  { name: "Emily", salary: 80000, department: "HR" },
  { name: "David", salary: 70000, department: "IT" },
]);

console.log(hodimlarMaoshi(employees));
