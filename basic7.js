/*let student1="Anu";
let student2="Ajay";
let student3="Arya";
let students=["Anu","Ajay","Arya"];
console.log (students[0]);
console.log (students[1]);*/

let fruits=["Apple","Orange","Grapes"];
console.log(fruits.length);
fruits.push("Banana");
console.log(fruits);
fruits.pop();
console.log(fruits);

fruits.unshift("Kiwi");
console.log(fruits);

fruits.shift();
console.log(fruits);
console.log(fruits.indexOf("Grapes"));
console.log(fruits.indexOf("Kiwi"));

console.log(fruits.includes("Apple"));
console.log(fruits.includes("Kiwi"));