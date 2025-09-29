//constructor is used to create a template
function car(make,model){
    this.make=make  //creates a memory placeholder named make to stor parameter make.
    this.model=model    //here this refers to the newely created object inside the constructor function.
}

let myCar = new car("toyota","supra")   //new keyword is used to create an object as it is used to access content/ variables inside the function.
console.log(myCar)

function Tea(type){
    this.type=type
    this.func= function(){
        return `this is a ${this.type} tea`
    }
}
let tea=new Tea('oolong')
console.log(tea.func())

function Animal(species){
    this.species=species
}
Animal.prototype.sound = function() {   //used for functions to gain access of the variables intiallised in the animal operator.
    return `this ${this.species} mf makes a sound`
}
let Dog =new Animal(`dog`)
console.log(Dog.sound())

//exceptions
function drink(type){
    if(!new.target){
        throw new Error("Drink must be called with new keyword .")

    }
    this.type=type
}
let coffee = new drink("coffee")
let tea1 = drink("tea")

