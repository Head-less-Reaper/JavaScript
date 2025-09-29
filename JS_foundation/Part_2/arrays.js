let teaFlavours = ["green tea","black tea", "oolong tea"];
let firstTea = teaFlavours[0];
console.log(firstTea);

let cities = ["london","tokyo" , "paris" ,"new york"]
let favCities = cities[2];
console.log(favCities)

let teaTypes = ["herbal chai" , "white chai" , "masala chai"]
teaTypes[1] = "jasmine chai";
console.log(teaTypes);

//methods to add value in the arrays.
let citiesVisited =["Banglore","bokaro"];
citiesVisited[2]="Siliguri" //or
citiesVisited[citiesVisited.length] = "Vishakapatnam"   //or
citiesVisited.push("Mysuru")
console.log(citiesVisited)
//method to remove value in arrays
citiesVisited.pop() //removes the last element of arrays
console.log(citiesVisited)

//soft copy
let popularTeas = ["green tea " , "oolong tea " , "chai"];
let softCopy = popularTeas
console.log(softCopy)
popularTeas.pop()
console.log(softCopy)

//hard copy
let hardcopy = [...popularTeas];    //or
let hardcopy1 = popularTeas.slice();
console.log(hardcopy)

//concatenation of arrays
let europeanCities = ["paris" , "berlin"]
let asianCities = ["tokyo" , "bali"]

let allCities = europeanCities +asianCities;    //does the job but return it as a string
console.log(typeof allCities);

//or 
let allcities1 = [europeanCities,asianCities] //returns an array type
console.log(allcities1)

// genuine way
let allcities2 = europeanCities.concat(asianCities);
console.log(allcities2)

//finding length
console.log(allCities.length);

//checking if the given element is in the array or not
let isConsist = europeanCities.includes("paris");   //it is case sensitive.
console.log(isConsist);
