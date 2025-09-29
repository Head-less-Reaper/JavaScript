let sum=0;
let i=0;
while(i <= 5){
    sum+=i;
    i++;
}
// console.log(`the total sum is ${sum}`);

//problem 2

let countdown = [];
let i1 = 5;
while( i1 >= 1){
    countdown.push(i1);
    i1--;
}
// console.log(`the array is ${countdown}`);

//problem 3

let teaCollection = []
let tea
do {
    console.log("Please write stop to end writing the value ..")
   tea = prompt(`Please enter your favourite tea : `); //it is not supported by node but is used to take input from user.
    if(tea != "stop"){
        teaCollection.push(tea)
    }

} while (tea != 'stop');
console.log(teaCollection);

//problem 4
let final=[];
let arru = [2,4,6];

for (let index = 0; index < arru.length; index++) {
    final.push(arru[index]*2);
    
}
console.log(final);