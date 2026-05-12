// // Exercise 1 variables and strings
// const name = "John";
// const age = 20;
// const school = "UNILAG";


// console.log(`My name is ${name}and i study at ${school}, I am ${age} yers old"`)

// // Exercise 2 number and maths

// const num1 = Number(prompt('Enter a number: '));
// const num2 = Number(prompt('Enter a number: '));

// console.log(`Addition: ${num1 + num2}`);
// console.log(`Subtraction: ${num1 - num2}`);
// console.log(`Multiplication: ${num1 * num2}`);
// console.log(`Remainder: ${num1 % num2}`);

// // Exercise 3 conditionals

// const grade = prompt("Enter your score");
// if (grade >= 75){
//     console.log("Your grade is A");
// }
// else if (grade >= 60 && grade < 70){
//     console.log("Your grade is B ");
// }
// else if (grade >= 50 && grade < 60){
//     console.log("Your grade is C");
// }
// else if (grade < 50){
//     console.log("Your grade is F");
// }

// else {
//     console.log("You don't have a grade")
// };

// // exercise 4 loops

// for (let i = 1; i <= 100; i++){
//     console.log(i);
// };
// for (let i = 1; i <= 50; i++){
//     if (i % 2 === 0){
//         console.log(i)
//     }
// };
// for (let i = 1; i <= 10; i++){
//     const table = (7 * i);
//     console.log(table)
// };
    
// // exercise 5 - functions

//    function temp (celcius) {
//    let result = (celcius * 9/5) + 32;
//     return result
// };

// console.log(temp(0));
// console.log(temp(100));


// function birthYear (age){
//     let result = (2026 - age);
//     return result
// };
// console.log(birthYear(18))


// function number (num1, num2){
//     if (num1 > num2){
//         return num1
//     }

//     else{
//         return num2
//     }

// };

//  console.log(number(2, 5));


// // exercise 6
// const numbers = [4, 2, 9, 1, 7, 3, 8, 5, 6];
// for (let i = 0; i < numbers.length; i++){
//     console.log(numbers[i]);
// };

// let largest = numbers[0];
// for (let i = 0; i < numbers.length; i++){
//     if(numbers[i] > largest){
//         largest = numbers[i]
//     };
// };
// console.log(largest);

// // exercise 7 - array methods

// let sum = 0;
// for (let i = 0; i < numbers.length; i++){
//     sum += numbers[i];
// };
// console.log(sum);
//  for(let i = numbers.length - 1; i >= 0; i--){
//     console.log(numbers[i])
//  };

// const mapping = numbers.map(function(num){
//     return num * 2;
// });
// console.log(mapping);

// const filtering = numbers.filter(function(num){
//     return num > 5
// });
// console.log(filtering);

// const reducing = numbers.reduce(function(sum, total){
//     return sum + total
// }, 0)
// console.log(reducing)


// // exercise 8 - Objects

// const student = {
//     name: "Zainab",
//     age: "18",
//     course: "Software Engineering",
//     gpa: "4.7"
// }
// function studentInfo(student){
// console.log(`${student.name} is ${student.age} years old, studying ${student.course} with a GPA of ${student.gpa}`)
// }
// studentInfo(student)

// // exercise 9 - array of objects

// const students = [
//     { name: "Zainab", age: 18, course: "Software Engineering", gpa: 4.7 },
//     { name: "Ahmed", age: 20, course: "Computer Science", gpa: 3.8 },
//     { name: "Fatima", age: 19, course: "Cybersecurity", gpa: 4.2 },
//     { name: "Emeka", age: 21, course: "Software Engineering", gpa: 3.5 },
//     { name: "Aisha", age: 22, course: "Data Science", gpa: 3.9 }
// ]

// const finding = students.find(function(student){
//     return student.name === 'Zainab'
// });
// console.log(finding);

// const returning = students.filter(function(student){
//     return student.gpa > 3.9
// });
// console.log(returning);

// students.sort(function(a, b){
//     return b.gpa - a.gpa
// });
// console.log(students)

console.log('Start');
setTimeout(function(){
    console.log('I am the async part')
}, 3000)
console.log("End")