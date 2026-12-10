//PRIMITIVE

// 7 types : string , number, boolean, null, undefined, symbol, bigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = true
const outsidetemp = null 
let emailId;

const id = Symbol('123')
const newId = Symbol('123')
console.log(id === newId);

const bigNumber = 273492437298n
console.log(typeof bigNumber);


//REFERENCES (NON PRIMTIVE) 

//Array, Object, function

const heros = ["ironman", "spiderman", "thor"];
let myObj = {
    name: "Waqar",
    age: 21,
}

const myfunction = function() {
    console.log("hello world");
}

console.log(typeof myfunction);
