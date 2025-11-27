// Part 1

// Q. 1
// let str = "123";
// str = Number(str);
// str += 7;
// console.log(str);

// Q. 2
// let num = 0;
// num || console.log("Invalid");

// Q. 3
// for (let i = 1; i <= 10; i++) {
//     if (i % 2 === 0) continue;
//     console.log(i);
// }

// Q.4
// let arr = [1, 2, 3, 4, 5];
// let result = arr.filter(element => element % 2 === 0);
// console.log(result);

// Q. 5
// let arr1 = [1, 2, 3], arr2 = [4, 5, 6];
// let merge = [...arr1, ...arr2];
// console.log(merge);

// Q. 6
// let day = 2;
// switch (day){
//     case 1 : console.log("Sunday");
//             break;
//     case 2 : console.log("Monday");
//             break;
//     case 3 : console.log("Tuesday");
//             break;
//     case 4 : console.log("Wednesday");
//             break;
//     case 5 : console.log("Thursday");
//             break;
//     case 6 : console.log("Friday");
//             break;
//     case 7 : console.log("Saturday");
//             break;
// }

// Q. 7
// let arrayOfStrings = ["a", "ab", "abc"];
// let lengths = arrayOfStrings.map(str => str.length);
// console.log(lengths);

// Q. 8
// function checkDivisblity(num) {
//     if (num % 3 === 0 && num % 5 === 0){
//         console.log("Divisible by both");
//     } else if (num % 3 === 0){
//         console.log("Only divisible by 3");
//     } else {
//         console.log("Only divisible by 5");
//     }
// }
// let num = 15;
// checkDivisblity(num);

// Q. 9
// square = (num) => num**2;
// let num = 5;
// console.log(square(num));

// Q. 10
// function destructure (obj) {
//     let {name, age} = obj;
//     return `${name} is ${age} years old`;
// }
// const person = {
//     name: 'john',
//     age: 25,
// }
// console.log(destructure(person));

// // Q. 11
// function sumAll(...numbers) {
//     return numbers.reduce((acc, cur) => acc + cur, 0)
// }
// console.log(sumAll(1, 2, 3, 4, 5));

// Q. 12
// function promiseSuccess() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("success");
//         }, 3000)
//     })
// }
// promiseSuccess().then(result => console.log(result));

// Q. 13
// function largestNum(arr) {
//     let largest = arr[0];
//     for (let i=1; i < arr.length; i++){
//         if (arr[i] > largest){
//             largest = arr[i];
//         }
//     }
//     return largest;
// }
// const arr = [1, 3, 7, 2, 4];
// console.log(largestNum(arr));

// Q. 14
// function getKeys(obj) {
//   return Object.keys(obj);
// }
// const person = {
//   name: "John", 
//   age: 30
// };
// console.log(getKeys(person)); 

// Q. 15
// function splitString(str) {
//     return str.split(' ');
// }
// let str = "The quick brown fox";
// console.log(splitString(str));



// Part 2

// Q. 1
// forEach is an array method bout for of is not, forEach doesn't work with async-await but for of works.
// we use forEach when we want to loop over an array and do ant task on ekement, index or the whole arra.
// we use for of when we wat to loop over an array with it's elements only.

// Q. 2
// the hoisting is the proccess of raising up any declared variable so we can use it before its initialization.
// the tempral dead zone (TDZ) is the zone defore the declaration of the variable, It only happens when using (let, const).
// ex:
// console.log(num);

// var num = 3;

// Q.3
// == compares tow variables in thier values only.
// === compares tow variables in thier values and types.

// Q.4
// We use try-catch to catch any errors if happened, It's important with async-await because errors could happen so can catch it and do another operation.

// Q. 5
// Type conversion is proccess of changing th type of a variable but we do it manually.
// ex:
// let str = "5";
// let num  = Number(str);
// Type coersion is proccess of changing th type of a variable automatically, javascript do it behind the scenes.
// ex:
// let str = "5";
// let num = 7;
// let merge = str + num; // num will be turned to a string