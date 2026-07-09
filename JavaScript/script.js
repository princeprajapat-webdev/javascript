// // 1. varibales:-
// // var variable:-
// // this is a function scope variable
// var x = 10;
// var x = 20;
// console.log(x);


// // let variable:-
// // this is a  block scope variable
// let y = 30;
// y = 40;
// console.log(y);


// // const variable:-
// // this is block scope variable
// const z = 50;
// console.log(z);



// // 2. datatypes:-
// // primitive datatypes:-
// // number:-
// let xy = 70;
// console.log(typeof xy);


// // non-primitive datatypes:-
// // array:-
// const data2 = [
//     {
//         name: "prince",
//         age: 21,
//     },
//     {
//         name: "prince",
//         age: 21,
//     },
//     {
//         name: "prince",
//         age: 21,
//     }
// ]
// console.log(data2, typeof data2);

// // object:-
// const data = {
//     name: "prince",
//     age: 21,
// }
// console.log(data, typeof data);

// // function:-
// function add(a = 5, b = 2) {
//     console.log("The addition of " + a + " and " + b + " is: " + (a + b));
// }
// add();



// // 3. operators:-
// // arithmetic operator:-
// // addition operator:-
// let x1 = 4;
// let y1 = 6;
// let z1 = x + y;
// console.log(z1);

// // substraction operator:-
// let xy1 = 57;
// let yz1 = 50;
// let xyz1 = xy1 - yz1;
// console.log(xyz1);

// // multiplication operator
// // division operator

// // exponentiation operator:-
// let a = 2;
// let b = 3;
// let c = a ** b;
// console.log(c);

// // modulus operator:-
// let ab = 5;
// let bc = 2;
// let abc = ab % bc;
// console.log(abc);

// // increment operator
// // decrement operator


// // assignment operator
// // = operator:-
// let p = 5;
// let q = p;
// console.log(q);

// // += operator:-
// let pq = 5;
// let qr = 2;
// // (means pq = pq + qr)
// pq += qr;
// console.log(pq);

// // -= operator
// // *= operator
// // **= operator
// // /= operator
// // %= operator


// // conditional operator:-
// // == operator:-
// let xy2 = 40;
// let yz2 = 40;
// if (xy2 == yz2) {
//     console.log("Yes! 40 is equal to 40...");
// }
// else {
//     console.log("No! 40 is not equal to 40...");
// }

// // === operator:-
// let age = "prince";
// let name = "prince";
// if (age === name) {
//     console.log("Yes! " + typeof age + " and " + typeof name + " are of same datatype...")
// }
// else {
//     console.log("No! " + typeof age + " and " + typeof name + " are not of same datatype...")
// }

// // != operator:-
// let a2 = 10;
// let b2 = 1;
// if (a2 != b2) {
//     console.log("No! 10 is not equal to 1...");
// }
// else {
//     console.log("Yes! 10 is equal to 1...");
// }

// // !== operator:-
// let age1 = 21;
// let name1 = "prince";
// if (age1 !== name1) {
//     console.log("No! " + typeof age1 + " and " + typeof name1 + " are not of same datatype...")
// }
// else {
//     console.log("Yes! " + typeof age1 + " and " + typeof name1 + " are of same datatype...")
// }

// // > operator:-
// let x2 = 30;
// let y2 = 20;
// if (x2 > y2) {
//     console.log("Yes! 30 is greater than 20...");
// }
// else {
//     console.log("No! 30 is not greater than 20...");
// }

// // < operator
// // >= operator
// // <= operator


// // logical operator:-
// // &&= operator
// // ||= operator
// // ??= operator



// // 4. input/output functions:-
// // alert:-
// alert("Welcome to our website!");


// // confirm:-
// let result = confirm("Did you like our website?");
// console.log(result);


// // console:-
// // console.log:-
// let loga = 10;
// let logb = 10;
// let logc = loga + logb;
// console.log(logc);

// // console.error:-
// console.error("The error is here...");

// // console.warn:-
// console.warn("The warning is here...");


// // prompt:-
// let name = prompt("Enter your name here...");
// alert(name);



// // 5. if/else statement:-
// function result() {
//     let result = prompt("Enter your marks here:-")
//     if (result > 100) {
//         alert("Please enter correct value...");
//     } else if (result <= 100 && result >= 96) {
//         alert("You've passed with O grade!");
//     } else if (result <= 95 && result >= 91) {
//         alert("You've passed with A= grade!");
//     } else if (result <= 90 && result >= 81) {
//         alert("You've passed with A grade!");
//     } else if (result <= 80 && result >= 71) {
//         alert("You've passed with B grade!");
//     } else if (result <= 70 && result >= 61) {
//         alert("You've passed with C grade!");
//     } else if (result <= 60 && result >= 51) {
//         alert("You've passed with D grade!");
//     } else if (result <= 50 && result >= 40) {
//         alert("You've passed with E grade!");
//     } else if (result <= 39 && result >= 1) {
//         alert("You've failed!");
//     } else if (result == 0) {
//         alert("Please enter correct value...");
//     } else {

//     }
// }



// // 6. switch:-
// // 1. switch:-
// let day = 1;
// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         console.log(day);
//         break;
//     default:
//         console.log("Invalid Day");
// }

// // 2. switch:-
// let num1 = 10;
// let num2 = 5;
// let operator = "+";
// switch (operator) {
//     case "+":
//         console.log(num1 + num2);
//         break;
//     case "-":
//         console.log(num1 - num2);
//         break;
//     case "*":
//         console.log(num1 * num2);
//         break;
//     case "/":
//         console.log(num1 / num2);
//         break;
//     default:
//         console.log("Invalid Operator");
// }

// // 3. switch:-
// const userRole = "manager";
// const managerRole = "manager";
// const adminRole = "admin";
// switch (userRole) {
//     case managerRole:
//         console.log("Access to manager dashboard.");
//         break;
//     case adminRole:
//         console.log("Access to full system admin control.");
//         break;
//     default:
//         console.log("No user found...");
// }

// // 4. switch:-
// let aaa = "0";
// switch (aaa) {
//     case 0:
//         console.log("Off");
//         break;
//     case "0":
//         console.log("On");
//         break;
//     default:
//         console.log("No value found...");
// }

// // 5. switch:-
// const basePrice = 100;
// const budget = 120;
// switch (budget) {
//     case (basePrice + 50):
//         console.log("High budget.");
//         break;
//     case (basePrice + 20):
//         console.log("Perfect budget.");
//         break;
// }



// // 7. loops:-
// // for loop:-
// // numbers from 1 to 10:-
// let i;
// for (i = 1; i <= 10; i++) {
//     console.log(i);
// }

// // numbers from 10 to 1:-
// let ii;
// for (ii = 10; ii >= 1; ii--) {
//     console.log(ii);
// }

// // sum of numbers from 1 to 10:-
// let i1;
// let y1 = 1;
// for (i1 = 1; i1 <= 10; i1++) {
//     y1 = y1 + i1;
// }
// console.log("Sum of numbers from 1 to 10: " + y1);

// // factorial of 5:-
// let i2;
// let y2 = 1;
// for (i2 = 5; i2 >= 1; i2--) {
//     y2 *= i2 // 5*1, 4*5, 3*20, 2*60, 1*120 = 120
// }
// console.log("Factorial of 5 is: " + y2);


// nested for loop: -
// // printing numbers in pattern:-
// for (let i = 1; i <= 5; i++) {
//     let rows = "";
//     for (let j = 1; j <= i; j++) {
//         rows += j;
//     }
//     console.log(rows);
// }

// // printing numbers in pattern:-
// for (let i = 1; i <= 5; i++) {
//     let rows = "";
//     for (let j = 1; j <= i; j++) {
//         rows += i;
//     }
//     console.log(rows);
// }

// // printing stars in pattern:-
// for (let i = 1; i <= 5; i++) {
//     let rows = "";
//     for (let j = 1; j <= i; j++) {
//         rows += " *";
//     }
//     console.log(rows);
// }
// console.log("");

// // printing stars in pattern:-
// for (let i = 1; i <= 9; i++) {
//     let rows = "";
//     let stars;
//     if (i <= 5) {
//         stars = i;
//     } else {
//         stars = 10 - i;
//     }
//     for (let j = 1; j <= stars; j++) {
//         rows += " *";
//     }
//     console.log(rows);
// }


// // while loop:-
// // printing numbers from 1 to 5:-
// let i3 = 1;
// while (i3 <= 5) {
//     console.log(i3);
//     i3++;
// }

// // printing numbers from 5 to 1:-
// let i4 = 5;
// while (i4 > 0) {
//     console.log(i4);
//     i4--;
// }

// // sum of numbers from 1 to 5:-
// let i5 = 1;
// let y3 = 0;
// while (i5 <= 5) {
//     y3 += i5;
//     i5++;
// }
// console.log(i6);

// // checking right password:-
// let password = "";
// while (password !== "admin123") {
//     password = prompt("Enter Password");
// }


// // do while loop: -
// // printing numbers from 1 to 5: -
// let i6 = 1;
// do {
//     console.log(i6);
//     i6++;
// } while (i6 <= 5);



// // 8. functions:-
// // function declaration:-
// function minus(a, b) {
//     console.log(a - b);
// }
// minus(10, 5);


// // anonymous function:-
// function(a, b) {
//     console.log(a + b);
// }


// // function expression:-
// const add = function (a, b) {
//     console.log(a + b);
// }
// add(10, 5);


// // arrow function:-
// const greet = () => {
//     console.log("Good Morning!");
// }
// greet();


// // callback function:-
// function hello(name) {
//     console.log("Hello! " + name);
// }
// function processUser(callback) {
//     callback("Prince");
// }
// processUser(hello);


// // recursive function:-
// function countdown(n) {
//     if (n === 0) {
//         return;
//     }
//     console.log(n);
//     countdown(n - 1);
// }
// countdown(5);


// // higher order function:-
// function hi() {
//     return function () {
//         console.log("Hi!");
//     };
// }
// const msg = hi();
// msg();



// // 9. array & array methods:-
// // array:-
// let fruits = ["apple", "banana", "mango"];
// console.log(fruits);


// // array property:-
// // length:-
// let names = ["ram", "shyaam"];
// console.log(names.length);


// // array methods:-
// // toString():-
// let numbers = [12, 15];
// console.log(numbers.toString());

// // join():-
// let items = ["bucket", "television"];
// console.log(items.join("-"));

// // pop():-
// let numbers1 = [51, 44, 98];
// let n = numbers1.pop();
// console.log(n);
// console.log(numbers1);

// // push():-
// let names1 = ["kishan", "amit", "rohan"];
// console.log(names1.push("ram"));
// console.log(names1);

// // shift():-
// let numbers2 = [12, 46, 45];
// console.log(numbers2.shift());
// console.log(numbers2);

// // unshift():-
// let numbers3 = [12, 45, 87];
// console.log(numbers3.unshift(10));
// console.log(numbers3);

// // slice():-
// let nums = [10, 20, 30, 40, 50, 60];
// console.log(nums.slice(1, 5));

// // splice():-
// let nums1 = [10, 20, 30, 40];
// nums1.splice(1, 3, 100);
// console.log(nums1);

// // map():-
// let nums2 = [1, 2, 3, 4];
// let result = nums2.map(num => num * 2);
// console.log(result);
// console.log(nums2);

// // filter():-
// let nums3 = [10, 15, 20, 25];
// let result1 = nums3.filter(num => num > 15);
// console.log(result1);

// // reduce():-
// let nums4 = [1, 2, 3, 4];
// let total = nums4.reduce((sum, num) => sum + num, 0);
// console.log(total);

// // some():-
// let nums5 = [10, 20, 30];
// let result2 = nums5.some(num => num > 25);
// console.log(result2);

// // every():-
// let nums6 = [10, 20, 30];
// let result3 = nums6.every(num => num > 5);
// console.log(result3);

// // forEach():-
// let fruits1 = ["Apple", "Banana", "Mango"];
// fruits1.forEach(fruit => {
//     console.log(fruit);
// });

// // find():-
// let nums7 = [10, 20, 30, 40];
// let result4 = nums7find(num => num > 10);
// console.log(result4);

// // includes():-
// let nums8 = [1, 2, 3];
// let result5 = nums8.includes(1);
// console.log(result5);



// // 10. object & object methods:-
// // object:-
// // syntax:-
// const student = {
//     name: "Prince",
//     age: 21,
//     city: "Jaipur"
// }
// console.log(student);

// // dot notation:-
// const student1 = {
//     name: "Prince",
//     age: 21,
//     city: "Jaipur"
// }
// console.log(student.name);

// // bracket notation:-
// const student2 = {
//     name: "Prince",
//     age: 21,
//     city: "Jaipur"
// }
// console.log(student2["age"]);


// object properties: -
// // adding new property:-
// const student3 = {
//     name: "Prince",
//     age: 21,
// }
// student3.city = "Jaipur";
// console.log(student3);

// // updating property:-
// const student4 = {
//     name: "Prince",
//     age: 20,
//     city: "Jaipur"
// }
// student4.age = 21;
// console.log(student4);

// // deleting property:-
// const student5 = {
//     name: "Prince",
//     age: 21,
//     city: "Jaipur"
// }
// delete student5.city;
// console.log(student5);


// // object methods:-
// const student6 = {
//     name: "Prince",
//     age: 21,
//     city: function () {
//         console.log("Jaipur");
//     }
// }
// console.log(student6.name);
// console.log(student6.age);
// student6.city();

// // this keyword:-
// const student7 = {
//     name: "Prince",
//     age: 21,
//     city: function () {
//         console.log(this.name + " live in Jaipur");
//     }
// }
// console.log(student7.name);
// console.log(student7.age);
// student7.city();


// // important object methods:-
// // Object.keys():-
// const student8 = {
//     name: "Prince",
//     age: 21,
//     city: "Jaipur"
// }
// console.log(Object.keys(student8));

// // Object.values():-
// const student9 = {
//     name: "Prince",
//     age: 21,
//     city: "Jaipur"
// }
// console.log(Object.values(student9));

// // Object.entries():-
// const student10 = {
//     name: "Prince",
//     age: 21,
//     city: "Jaipur"
// }
// console.log(Object.entries(student10));

// // hasOwnProperty():-
// const student11 = {
//     name: "Prince",
//     age: 21,
//     city: "Jaipur"
// }
// console.log(student11.hasOwnProperty("name"));


// // loops through object:-
// // for in loop:-
// const student12 = {
//     name: "Prince",
//     age: 21,
//     city: "Jaipur"
// }
// for (let key in student12) {
//     console.log(key, student12[key]);
// }

// // nested object:-
// const student13 = {
//     name: "Prince",
//     age: 21,
//     address: {
//         city: "Jaipur"
//     }
// }
// console.log(student13.name);
// console.log(student13.age);
// console.log(student13.address.city);



// // 11. string & string methods:-
// // string:-
// let name = "Prince";
// let city = 'Jaipur';
// let message = `Hello!`;
// console.log(name);
// console.log(city);
// console.log(message);


// // string property:-
// // length:-
// let text = "JavaScript";
// console.log(text.length);


// // string methods:-
// // toUpperCase():-
// let text1 = "hello";
// console.log(text1.toUpperCase());

// // toLowerCase():-
// let text2 = "HELLO";
// console.log(text2.toLowerCase());

// // trim():-
// let text3 = "   Hello   ";
// console.log(text3.trim());

// // charAt():-
// let text4 = "JavaScript";
// console.log(text4.charAt(4));

// // indexOf():-
// let text5 = "JavaScript";
// console.log(text5.indexOf("J"));

// // includes():-
// let text6 = "JavaScript";
// console.log(text6.includes("Script"));

// // slice():-
// let text7 = "JavaScript";
// console.log(text7.slice(0, 4));

// // replace():-
// let text8 = "I like Java";
// console.log(text8.replace("Java", "JavaScript"));

// // [to replace all characters]:-
// // replace():-
// let text9 = "I like Java. Java is a good language.";
// console.log(text9.replace(/Java/g, "JavaScript"));

// // replaceAll():-
// let text10 = "I like Java. Java is a good language.";
// console.log(text10.replaceAll("Java", "JavaScript"));

// // concat():-
// let first = "Hello";
// let second = "World";
// console.log(first.concat(" ", second));

// // split():-
// let text11 = "HTML,CSS,JS";
// console.log(text11.split(","));



// // 12. date and time:-
// // create current date and time:-
// let d = new Date();
// console.log(d);


// // get date information:-
// let gd = new Date();
// console.log(gd.getDate());
// console.log(gd.getMonth() + 1); //(0-11)
// console.log(gd.getFullYear());
// console.log(gd.getHours());
// console.log(gd.getMinutes());
// console.log(gd.getSeconds());


// // set date information:-
// let sd = new Date();
// sd.setFullYear(2027);
// sd.setMonth(11);
// sd.setDate(25);
// console.log(sd);


// // create custom date:-
// let cd = new Date("2026-12-25");
// console.log(cd);



// // 13. destructuring:-
// // array destructuring:-
// const colors = ["Red", "Green", "Blue"];
// const [first, second, third] = colors;
// console.log(first);
// console.log(second);
// console.log(third);


// // object destructuring:-
// const student = { name: "John", age: 20 };
// const { name, age } = student;
// console.log(name);
// console.log(age);



// // 14. spread and rest operator:-
// // spread operator:-
// // array example:-
// const nums1 = [1, 2, 3];
// const nums2 = [...nums1, 4, 5];
// console.log(nums2);

// // object example:-
// const student = { name: "John" };
// const newStudent = { ...student, age: 20 };
// console.log(newStudent);


// rest operator: -
// // array example:-
// const [first, ...others] = [10, 20, 30, 40];
// console.log(first);
// console.log(others);

// // function example:-
// function showNumbers(...numbers) {
//     console.log(numbers);
// }
// showNumbers(1, 2, 3, 4);



// // 15. ternary operator:-
// let age = 18;
// let result = age >= 18 ? "Adult" : "Minor";
// console.log(result);



// // 16. callback hell:-
// setTimeout(() => {
//     console.log("Step 1");
//     setTimeout(() => {
//         console.log("Step 2");
//         setTimeout(() => {
//             console.log("Step 3");
//             setTimeout(() => {
//                 console.log("Step 4");
//             }, 1000);
//         }, 1000);
//     }, 1000);
// }, 1000);



// // 17. promise and promise chain:-
// promise: -
//     let promise = new Promise((resolve, reject) => {
//         let success = true;
//         if (success) {
//             resolve("Data Loaded");
//         } else {
//             reject("Failed");
//         }
//     });
// console.log(promise);

// // then():-
// let promise1 = new Promise((resolve, reject) => {
//     let success = true;
//     if (success) {
//         resolve("Data Loaded");
//     } else {
//         reject("Failed");
//     }
// });
// promise1.then((result) => {
//     console.log(result);
// });

// // catch():-
// let promise2 = new Promise((resolve, reject) => {
//     let success = false;
//     if (success) {
//         resolve("Data Loaded");
//     } else {
//         reject("Failed");
//     }
// });
// promise2.catch((error) => {
//     console.log(error);
// });


// // promise chain:-
// let promise3 = new Promise((resolve) => {
//     resolve(10);
// });
// promise3
//     .then((num) => {
//         console.log(num);
//         return num * 2;
//     })
//     .then((num) => {
//         console.log(num);
//         return num * 2;
//     })
//     .then((num) => {
//         console.log(num);
//     });



// 18. async/await:-
// syntax:-
// function downloadFile() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("File Downloaded");
//         }, 3000);
//     });
// }
// async function startDownload() {
//     console.log("Downloading...");
//     let message = await downloadFile();
//     console.log(message);
//     console.log("Download Complete");
// }
// startDownload();


// // fetching api:-
// async function getUsers() {
//     let response = await fetch("https://jsonplaceholder.typicode.com/users");
//     let data = await response.json();
//     console.log(data);
// }
// getUsers();


// // error handling:-
// async function getData() {
//     try {
//         let response = await fetch("https://wrong-url.com");
//         let data = await response.json();
//         console.log(data);
//     } catch (error) {
//         console.log("Error:", error);
//     }
// }
// getData();


// // multiple await:-
// function getUser() {
//     return new Promise(resolve => {
//         setTimeout(() => resolve("User: John"), 1000);
//     });
// }
// function getPosts() {
//     return new Promise(resolve => {
//         setTimeout(() => resolve(["Post 1", "Post 2"]), 2000);
//     });
// }
// function getComments() {
//     return new Promise(resolve => {
//         setTimeout(() => resolve(["Comment A", "Comment B"]), 1500);
//     });
// }
// async function work() {
//     let user = await getUser();
//     let posts = await getPosts();
//     let comments = await getComments();
//     console.log(user);
//     console.log(posts);
//     console.log(comments);
// }
// work();



// // * Events:-
// // click event:-
// function showMessage() {
//     alert("Button Clicked!");
// }


// // double click event:-
// function showText() {
//     alert("Button Double Clicked!");
// }


// // mouse over event:-
// function changeText() {
//     alert("Mouse is over the text.");
// }


// // key press event:-
// function typing() {
//     console.log("Key Pressed");
// }



// // * DOM:-
// // 19. getElementById():-
// function changeText() {
//     document.getElementById("heading").innerHTML = "Welcome Students";
// }



// // 20. querySelector():-
// console.log(document.querySelector("#title"));


// // querySelectorAll():-
// let para = document.querySelectorAll("p");
// console.log(para);



// // 21. classList:-
// // add class:-
// function addColor() {
//     document.getElementById("addColor").classList.add("addColor");
// }


// // remove class:-
// function removeColor() {
//     document.getElementById("removeColor").classList.remove("removeColor");
//     document.getElementById("removeColor").style.color = "white";
// }



// // 22. create/remove elements:-
// // createElement():-
// let newText = document.createElement("p");
// newText.innerText = "I am a new paragraph!";
// let box = document.getElementById("container");
// box.appendChild(newText);
// newText.style.color = "white";


// // remove():-
// function remove() {
//     let remove = document.getElementById("removeElement");
//     remove.remove();
// }



// // 23. Event Listeners:-
// // addEventListener():-
// document.getElementById("btn").addEventListener("click", function () {
//     alert("Button Clicked!");
// });



// // 24. BOM:-
// // Location Object:-
// function showLocationDetails() {
//     // href:-
//     console.log("Current URL (href): " + window.location.href);

//     // hostname:-
//     console.log("Host Name: " + window.location.hostname);

//     // pathname:-
//     console.log("Path Name: " + window.location.pathname);

//     // protocol:-
//     console.log("Protocol: " + window.location.protocol);

//     // origin:-
//     console.log("Origin: " + window.location.origin);
// }


// // Navigator Object:-
// function showNavigatorDetails() {
//     // userAgent:-
//     console.log("User Agent: " + window.navigator.userAgent);

//     // language:-
//     console.log("Browser Language: " + window.navigator.language);

//     // onLine:-
//     console.log("Is Browser Online?: " + window.navigator.onLine);

//     // platform:-
//     console.log("Platform: " + window.navigator.platform);
// }


// // Screen Object:-
// function showScreenDetails() {
//     // width:-
//     console.log("Screen Width: " + window.screen.width);

//     // height:-
//     console.log("Screen Height: " + window.screen.height);

//     // availWidth:-
//     console.log("Available Width: " + window.screen.availWidth);

//     // availHeight:-
//     console.log("Available Height: " + window.screen.availHeight);
// }


// // Window Size & Scroll Properties:-
// function showWindowDetails() {
//     // Window Size:-
//     console.log("Inner Width: " + window.innerWidth);
//     console.log("Inner Height: " + window.innerHeight);

//     // scroll position:-
//     console.log("Scroll X: " + window.scrollX);
//     console.log("Scroll Y: " + window.scrollY);
// }


// // smooth scroll:-
// function smoothScroll(id) {
//     const scroll = document.getElementById(id).offsetTop;
//     window.scrollTo({
//         top: scroll,
//         behavior: 'smooth'
//     });
// }



// // 25. JSON:-
// function showJsonSyntax() {
//     const jsonSyntaxData = {
//         "name": "Prince",
//         "age": 21,
//         "city": "Jaipur"
//     };
//     console.log("JSON keys must be enclosed in double quotes:");
//     console.log(jsonSyntaxData);
// }


// // stringify():-
// function convertToString() {
//     const userObj = { name: "Prince", age: 21 };
//     const jsonString = JSON.stringify(userObj);
//     console.log("Converted JavaScript Object to JSON String:-");
//     console.log(jsonString);
//     console.log(typeof jsonString);
// }


// // parse():-
// function convertToObj() {
//     const stringData = '{"name":"Prince","age":21,"city":"Jaipur"}';
//     const parsedObj = JSON.parse(stringData);
//     console.log("Converted JSON String back to JavaScript Object:-");
//     console.log(parsedObj);
//     console.log("Accessed Name property: " + parsedObj.name);
// }



// // 26. Local Storage:-
// // setItem():-
// function saveData() {
//     localStorage.setItem("studentName", "Prince");
//     localStorage.setItem("studentAge", "21");
//     localStorage.setItem("course", "JavaScript");
//     console.log("Data successfully saved inside local storage!");
// }


// // getItem():-
// function readData() {
//     let nameValue = localStorage.getItem("studentName");
//     console.log("Retrieved studentName from Local Storage: " + nameValue);
// }


// // removeItem():-
// function deleteData() {
//     localStorage.removeItem("studentAge");
//     console.log("studentAge key removed successfully!");
//     console.log("Checking age item again: " + localStorage.getItem("studentAge")); // Returns null
// }


// // clear():-
// function clearAllData() {
//     localStorage.clear();
//     console.log("Entire local storage data cleared for this website!");
//     console.log("Current active elements count: " + localStorage.length);
// }


// // key():-
// function getKeyName() {
//     let findKey = localStorage.key(0);
//     console.log("The name of the key stored at index position 0 is: " + findKey);
// }


// // length:-
// function checkLength() {
//     let totalCount = localStorage.length;
//     console.log("Total count of items current active in Local Storage: " + totalCount);
// }
