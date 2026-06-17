const employees = [
  { id: 1, name: "Rahul", salary: 25000 },
  { id: 2, name: "Kavin", salary: 50000 },
  { id: 3, name: "John", salary: 75000 }
];


const highSalaryEmployees = employees.filter(emp => emp.salary > 40000);
console.log(highSalaryEmployees);


const firstHighSalary = employees.find(emp => emp.salary > 60000);
console.log(firstHighSalary);


const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
console.log("Total Salary:", totalSalary);


const employeeNames = employees.map(emp => emp.name);
console.log(employeeNames);



function checkAdmission(name, age, percentage) {
  const student = { name, age, percentage };

  if (student.age >= 18 && student.percentage >= 60) {
    return `${student.name} - Admission Approved`;
  } else {
    return `${student.name} - Admission Rejected`;
  }
}

console.log(checkAdmission("Rahul", 19, 75));



const cart = [
  { product: "Shoes", price: 2000, qty: 2 },
  { product: "Watch", price: 1500, qty: 1 },
  { product: "Bag", price: 1000, qty: 3 }
];

// Total Bill
const totalBill = cart.reduce(
  (sum, item) => sum + item.price * item.qty,
  0
);
console.log("Total Bill:", totalBill);

// Most Expensive Product
const expensiveProduct = cart.reduce((max, item) =>
  item.price > max.price ? item : max
);
console.log(expensiveProduct);

// Product Names
const productNames = cart.map(item => item.product);
console.log(productNames);



const signal = "red";

switch (signal) {
  case "red":
    console.log("Stop! Fine: ₹1000 if crossed.");
    break;

  case "yellow":
    console.log("Wait. Fine: ₹500 for violation.");
    break;

  case "green":
    console.log("Go.");
    break;

  default:
    console.log("Invalid Signal");
}



const students = [
  { name: "A", mark: 95 },
  { name: "B", mark: 45 },
  { name: "C", mark: 80 },
  { name: "D", mark: 30 }
];

// Passed Students
const passed = students.filter(student => student.mark >= 50);
console.log(passed);

// Failed Students
const failed = students.filter(student => student.mark < 50);
console.log(failed);

// Grade List
const grades = students.map(student => {
  let grade;

  if (student.mark >= 90) grade = "A";
  else if (student.mark >= 75) grade = "B";
  else if (student.mark >= 50) grade = "C";
  else grade = "F";

  return { name: student.name, grade };
});

console.log(grades);



function placeOrder(customerName, ...items) {
  console.log("Customer:", customerName);
  console.log("Items:", items);
  console.log("Total Items:", items.length);
}

placeOrder("Rahul", "Pizza", "Burger", "Juice");



let balance = 5000;

function deposit(amount) {
  balance += amount;
  return balance;
}

function withdraw(amount) {
  if (amount <= balance) {
    balance -= amount;
  } else {
    console.log("Insufficient Balance");
  }
  return balance;
}

function checkBalance() {
  return balance;
}

console.log(deposit(2000));
console.log(withdraw(1000));
console.log(checkBalance());



const bookedSeats = [];

function bookSeat(seatNo) {
  if (bookedSeats.includes(seatNo)) {
    console.log("Seat Already Booked");
  } else {
    bookedSeats.push(seatNo);
    console.log(`Seat ${seatNo} Booked`);
  }
}

bookSeat("A1");
bookSeat("A2");
bookSeat("A1");

console.log("Booked Seats:");

for (let seat of bookedSeats) {
  console.log(seat);
}



function validateUser(username, password, email) {
  if (username.includes(" ")) {
    return "Username should not contain spaces";
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }

  if (!email.includes("@")) {
    return "Invalid Email";
  }

  return "Login Details Valid";
}

console.log(
  validateUser("rahul123", "password123", "rahul@gmail.com")
);




fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {

    // Product Titles
    products.forEach(product =>
      console.log(product.title)
    );

    // Products above ₹1000
    const costlyProducts = products.filter(
      product => product.price > 1000
    );

    console.log(costlyProducts);

    // Total Products
    console.log("Total Products:", products.length);
  })
  .catch(error => console.log(error));



  const dob = new Date("2002-08-15");

const weekdays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

console.log("Day:", dob.getDate());
console.log("Month:", dob.getMonth() + 1);
console.log("Year:", dob.getFullYear());
console.log("Weekday:", weekdays[dob.getDay()]);



const plan = "Premium";

const benefit =
  plan === "Mobile"
    ? "Watch on Mobile"
    : plan === "Basic"
    ? "HD Streaming"
    : plan === "Standard"
    ? "Full HD + 2 Screens"
    : plan === "Premium"
    ? "4K + 4 Screens"
    : "Invalid Plan";

console.log(benefit);



const patients = [
  { id: 1, name: "Raj", status: "Critical" },
  { id: 2, name: "Kavin", status: "Normal" },
  { id: 3, name: "John", status: "Critical" }
];

// Critical Patients
const criticalPatients = patients.filter(
  patient => patient.status === "Critical"
);

console.log(criticalPatients);

// Find Patient By ID
const patient = patients.find(
  patient => patient.id === 2
);

console.log(patient);

// Total Patients
console.log("Total Patients:", patients.length);




const inventory1 = [
  { id: 1, product: "Laptop" }
];

const inventory2 = [
  { id: 2, product: "Mouse" }
];

// Merge Arrays
const mergedInventory = [...inventory1, ...inventory2];

console.log(mergedInventory);

// Destructuring
const { id, product } = mergedInventory[0];

console.log(id);
console.log(product);

// Add New Product
const updatedInventory = [
  ...mergedInventory,
  { id: 3, product: "Keyboard" }
];

console.log(updatedInventory);




let groupMembers = ["Rahul", "John"];

// Add Member
groupMembers.push("Kavin");

// Add at Beginning
groupMembers.unshift("Arun");

// Remove Last Member
groupMembers.pop();

// Remove First Member
groupMembers.shift();

// Insert at Specific Position
groupMembers.splice(1, 0, "David");

console.log("Final Group Members:");
console.log(groupMembers);