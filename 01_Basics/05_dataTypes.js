// primitive data types
// number
let age = 25;
// string
let firstName = "John";
// boolean
let isLoggedIn = true;
// null
let emptyValue = null;
// undefined
let notDefined;
//symbol
let uniqueId = Symbol("id");

console.log(typeof age); // number
console.log(typeof firstName); // string
console.log(typeof isLoggedIn); // boolean
console.log(typeof emptyValue); // object (this is a known quirk in JavaScript)
console.log(typeof notDefined); // undefined

//non-primitive data types
// object
let person = {
  name: "Alice",
  age: 30,
};
console.log(typeof person); // object

// array
let numbers = [1, 2, 3, 4, 5];
console.log(typeof numbers); // object (arrays are a type of object in JavaScript)

// function
function greet() {
  return "Hello!";
}
console.log(typeof greet); // function
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//stack(primitives) and heap(non-primitives) memory allocation
//stack copy while heap copy reference