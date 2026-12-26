// //Creating a Promise
// const myPromise = new Promise((resolve, reject) => {
//     let success = true;

//     if (success) {
//         resolve("Task completed successfully!");
//     } else {
//         reject("Task failed!");
//     }
// });
// //Handling a Promise normally
// myPromise
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     })
//     .finally(() => { //this method executes no matter what
//         console.log("Operation finished.");
//     });
//     //Promise chaining
//     Promise.resolve(5) //Immediately creates a fulfilled Promise holding the value 5
//     .then((number) => {
//         return number * 2;
//     })
//     .then((number) => {
//         return number + 3;
//     })
//     .then((result) => {
//         console.log(result);
//     });
//     //Using async/await
//     async function getResult() {
//     const result = await myPromise;
//     console.log(result);
// }

// getResult();

async function greet() {
  return "Hello!";
}

console.log(greet()); 
// Output: Promise { <fulfilled>: 'Hello!' }  <-- NOT just "Hello!"
async function greet() {
    return "Hello";
}
greet().then(console.log)
greet().then((msg) => console.log(msg)
)

