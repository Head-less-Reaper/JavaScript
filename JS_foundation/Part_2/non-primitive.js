//objects : data structure used to store collections of related data and more complex entities
const obj = {       //here we can't modify the object but we can modify the data which is inputted in it as all of them are primmitive datatype.
    name:"Caffine_Coder",
    course:"Chai & Code",
    progress:"JS foundation",
    "Coding Skills":"noob"
};

obj.name=`Ayush`;
obj.course=`Anglea Yu`
obj.progress=`BootStrap`

console.log(obj);   //it will the modified value.
console.log(obj.name)
console.log(obj["Coding Skills"])   //mostly used and is a way to print key having spaces.
console.log(typeof(obj));

let today = new Date();

console.log(today);

//Array

let user = ["Ayush",true,1] //in JS we can store multiple datatype in an array
console.log(user[0]);

let isValue = true;
console.log(isValue + 1); //2

let isValue1 = "2abc";
console.log(Number(isValue1));  //NaN
console.log(typeof Number(isValue1));   //number

console.log(Number(null));  //0
console.log(Number(undefined)); //NaN

let num4 = '44';    //true as it is treated as number
let num5 = "44";    //false as it is consideres as string

if(typeof num4 === 'number'){
    console.log("true");
}
else{
    console.log("false");
}

let order=[];   //false as arrays comes under object.
if(typeof order === 'array'){
    console.log("true");
}
else{
    console.log("false");
}

let order1= []

console.log(order1.length)

if(order1.length === 0){
    console.log("is empty");
}
else{
    console.log("is not empty");
}
