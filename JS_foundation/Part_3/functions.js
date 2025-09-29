function makeTea(typeOfTea){
    let teaOrder = `make ${typeOfTea}`
    return teaOrder;
}

let Tea = makeTea("green tea")
// console.log(Tea)

// problem 2
function orderTea(teaType){     //execution contex of orderTea
    function confirmOrder() {
        return `ordered confired for chai`
    }
    return confirmOrder();  //returns a function
}

// // problem 3
// function function_name() {} //normal function
// const function_name=() =>{} //arrow function

// const calculateTotal = (price , quantity) =>{
//     return (price * quantity );
// }

const calculateTotal =(price,qty) => price*qty //implicit return 

totalCost = calculateTotal(5,1000050);
console.log(totalCost);

// function function_name() {
//     console.log(this)   //gives the context of the object passed as parameter.
// } 
// const function_name=() =>{
//     console.log(this)   //also gives the context but dont have the ability to display it
// } 

//problem 4
function makeTea (typeOftea){
    return `maketea : ${typeOftea}`
}

function processTeaOrder(fn){
    return fn("early grey")
}
let order=processTeaOrder(makeTea); //first class function
// console.log(order)

//problem 4

function createTeaMaker(name){
    return function (teaType){
        return `${name} making ${teaType}`; //closure property of function
    }
}
// console.log(createTeaMaker()); //output: [Function (anonymous)]
let teaMaker = createTeaMaker("hitesh");
console.log(teaMaker("greeen tea"));