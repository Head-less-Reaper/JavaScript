// Task 1:

const { parse } = require("path");
const { parseArgs } = require("util");
const { isNumberObject } = require("util/types");

// Write a function stringToNumber that takes a string input and tries to convert it to a number. If the conversion fails, return "Not a number".

function stringToNumber(a){
    let b =parseInt(a);
    if(isNaN(b)){
        return "Not a number"
    }
    else{
        return b;
    }
}

let b="afsdf"
console.log(stringToNumber(b));
// Task 3:

// Write a function whatAmI that takes an input and returns a string describing its type after conversion. If it's a number, return "I'm a number!", if it's a string, return "I'm a string!"

// function whatAmI(str2) {
//     if (typeof(str2)==="string"){
//         return ( "I'm a string!")
//     }
//    else{
//      return "I'm a number!";
//    }
    
// }
// let b= 12234

// let c = whatAmI(b);
// console.log(c)

// Write a function isItTruthy that takes an input and returns "It's truthy!" if the value is truthy in JavaScript, or "It's falsey!" if it's falsey.

function isItTruthy(input) {
    if(input){
        return "It's truthy!";
    }
    else{
        return "It's falsey!"
    }
}

// Write a function flipBoolean that takes any input and converts it to its boolean equivalent, then flips it. For example, true becomes false, 0 becomes true, etc.

function flipBoolean(input){
    return !Boolean(input);
}