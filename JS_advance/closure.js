function outer(){
    let counter = 1;
    return function(){
        counter++;
        return counter;
    }
}
const closure=outer();
console.log(closure());
console.log(closure());
console.log(closure());