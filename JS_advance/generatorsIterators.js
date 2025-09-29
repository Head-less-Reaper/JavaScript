//generators : are function which doest not execute the code in a single go instead pauses and resumes the execution of code

function* genrator(){
    yield 1;
    yield 2;
    yield 3;
}
//yield pauses the function and returns a value.

let ite = genrator();
console.log(ite.next().value);
console.log(ite.next().value);
console.log(ite.next().value);

//here .next() is a popular iterator that is used to remeber the value and then resume it to the next value.