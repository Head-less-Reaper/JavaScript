const { log } = require("console");
log("Hello !")

//problem 1
let array = ["ginger tea", "oolong tea" , "milk tea" , "chai" , "kashmiri tea"]
let arrray1 = []
for (let i = 0; i < array.length; i++) {
    const element = array[i];
    if (element != "chai") {
        arrray1.push(element);
        
    }
    else{
        // break;
        continue;
    }
}
console.log(arrray1);

//problem 2

let numbers = [1,2,3,4,5,6]
let num = []
for (const n of numbers) {
    if (n == 4) {
        break;

    }
    num.push(n);
    
}
console.log(num);

//problem 3

let teas =["chai", "ginger tea" , "herbal tea" ,"oolong tea" ,"elaichi tea"]
let prefferedTea=[]
for (const t of teas) {
    if (t === "herbal tea") {
        continue;
    }
    prefferedTea.push(t);
}
console.log(prefferedTea);

//problem 4
let cityPopulation ={
    delhi : 5600000 ,
    mumbai : 4700000,
    "bokaro steel city" : 89000000,
    kolkata : 5968509869384 
}

let city1 = {}  //only store key 


for (const key in cityPopulation) {
    // console.log(cityPopulation.key);    //it will give allvalues as undefined
    // console.log(cityPopulation[key]);      //rigth way to print the values.

    //if we need to store the whole key value pair we do it key=value

    city1[key]=cityPopulation[key];
    
}
console.log(city1)

// !!
console.log(Object.values(cityPopulation)) //is another way to print values.

let worldCities = {
    "delhi" :10,
    "ahemdabad":23,
    "mumbai":34,
    "banglore":55
}
let newCities = {}
for (const key in worldCities) {
    if(worldCities[key]>=40){
        continue;
    }
    newCities[key] = worldCities[key];
    
}
console.log(newCities)

let peace=[`new york`,`paris`, `london`]
let peace1 = []
peace.forEach(function (key) {
    if(key === "paris"){
        return;
    }
    peace1.push(key);   //here london will also be pushed as each value is passed in the function (one at a time) and the condition is checked for each value.
});
console.log(peace1);


