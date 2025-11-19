const employees = [
    { id: 1, name: "John", salary: 20000 },
    { id: 2, name: "Amit", salary: 30000 },
    { id: 3, name: "Riya", salary: 25000 },
    { id: 4, name: "Sneha", salary: 28000 }
];

// Find employee with salary > 25000
//const result = employees.find(emp => emp.salary > 25000);
const result = employees.filter(emp => emp.salary > 25000);
console.log(result);


console.log(result);
