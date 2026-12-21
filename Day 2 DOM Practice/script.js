console.log("JavaScript connected successfully!");
// console.log(document);
// console.log(document.title);
// console.log(document.head);
// console.log(document.body);
// console.log(document.URL);
// document.title = "My New Website";

const heading = document.getElementById("heading");

console.log(heading); //porer line er jonno etar output o change hoye jay because of hoisting
heading.innerText = "Welcome";
console.log(heading);