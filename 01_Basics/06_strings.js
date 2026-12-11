const name = "John Doe"; // string literal
const age = 30; // number literal
const isStudent = false; // boolean literal

// String concatenation
const greeting = "Hello, " + name + "! You are " + age + " years old.";
console.log(greeting); // Hello, John Doe! You are 30 years old.

// String interpolation (template literals)
const greetingTemplate = `Hello, ${name}! You are ${age} years old.`;
console.log(greetingTemplate); // Hello, John Doe! You are 30 years old.

// String methods
const upperCaseName = name.toUpperCase();
console.log(upperCaseName); // JOHN DOE

const lowerCaseName = name.toLowerCase();
console.log(lowerCaseName); // john doe

const nameLength = name.length;
console.log(nameLength); // 8

const firstCharacter = name.charAt(0);
console.log(firstCharacter); // J

const lastCharacter = name.charAt(name.length - 1);
console.log(lastCharacter); // e

const substring = name.substring(0, 4);
console.log(substring); // John

const includesDoe = name.includes("Doe");
console.log(includesDoe); // true

const replacedName = name.replace("John", "Jane");
console.log(replacedName); // Jane Doe

const splitName = name.split(" ");
console.log(splitName); // ["John", "Doe"]

const trimmedName = "   John Doe   ".trim();
console.log(trimmedName); // John Doe   

const url = "https://www.example.com";
const startsWithHttps = url.startsWith("https");
console.log(startsWithHttps); // true

const endsWithCom = url.endsWith(".com");
console.log(endsWithCom); // true   

console.log(url.replace("https", "http")); // http://www.example.com
console.log(url.includes("example")); // true

