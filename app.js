// console.log("Hello, World!");
// console.log("This is a simple Node.js application.");
// console.log(10+20);
// console.count("The sum of 10 and 20 is: " + (10 + 20));


// const students = [
//     { name: "Alice", age: 20 },
//     { name: "Bob", age: 22 },
//     { name: "Charlie", age: 19 }
// ];

// console.table(students);



 const fs = require('fs');

 fs.writeFile('aman.txt', 'Hello Aman!', (err) => {
     if (err) {
         console.log(err);
         return;
     }
     console.log("File created successfully");
 });