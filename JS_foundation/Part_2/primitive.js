let ex1=new Number(48);
console.log(Number.valueOf(ex1));
console.log(typeof(ex1));

//null or undefined

let ex2= new Boolean(undefined);
console.log(Boolean.valueOf(ex2));

//string

let myString = "hello"
let myString1 = 'hola'

let oldgreek = myString + " habibi";
let newgreek = `habibi ${myString}`;    //String Interpolation
let demo1 = `value of ${2*3}`; //under the dollar sign there we can perform some operations and computation.

console.log(oldgreek)
console.log(newgreek)
console.log(demo1)

//symbols

let demo2 = Symbol("Ayush");
let demo3 = Symbol("Ayush")

console.log(demo2 == demo3); // false as we haved named it same but it memory they are completely different as each of them are uniquely defined.