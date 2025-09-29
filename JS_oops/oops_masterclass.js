const { log } = require("node:console")

//prototype chain
function Animal(type){
    this.type=type
}

Animal.prototype.speak =function () {
    return `deadpool ${this.type}`
}

Array.prototype.uni=function () {  //we can access in all arrays
    return` wolfty ${this.type}`
}

let myarray = [1,2,3,4]
console.log(myarray.uni())

//class

class Vehicle{
    constructor(make,model){
        this.make=make
        this.model=model
    }
    //method
    start(){
        return`${this.model} is a car form ${this.make}`
    }
}
//inhertitance
class Car extends Vehicle{    //you can add more classes by adding comma
    //you can also add constructor in the code
    drive(){
        return`${this.make} : example of inheritance`
    }

}

let car =new Car("Rolls Royce","Z-class")
console.log(car.drive())
console.log(car.start());

//Encapsulatiom: restricting direct access to object data
class BankAccount{
    #balance =0;    //here the # denies the acces of the variable.
    account(amount){
        return (this.#balance+=amount)
    }
    bulk(){
        return `$ ${this.#balance}`
    }
}
let myAcc = new BankAccount();
console.log(myAcc.account(5000));
console.log(myAcc.balance)  //throws error/undefined as it is not accesible outside its defined class.

//abstraction : hiding the complexities and providing simple design.
class coffeeMachine{
    start(){
        return `the machine is starting ...`
    
    }
    type(typ){
        return `brewing ${typ} coffee`
    }
    allInOne(typ){
        let typ1 = this.start()
        let typ2 = this.type(typ)
        return `${typ1} + ${typ2}`
    }
}

let myCoffee = new coffeeMachine();
console.log(myCoffee.allInOne("haselnut"))

//polymorphism: ability to be displayed in one or more form or one interface for multiple data types
class Bird{
    fly(){
        return `flying ...`
    }
}
class Penguin extends Bird{
    fly(){  //methods get overwritten
        return`Penguins can't fly`
    }
}
let bird = new Bird();
let penguin = new Penguin();
console.log(bird.fly());
console.log(penguin.fly());

//static : can be defined for both methods and properties.
//and can be accessed by only the class in which it is defined.

class teaMaker{
    static start(){
        return `the machine is starting ...`
    }
    type(){
        return `making masala chai`
    }
}
let tea=new teaMaker()
console.log(tea.type());
//but
console.log(teaMaker.start());  //the tea variable can't access it as only the class teaMaker can access it due to static method.

//super keyword: the super keyword is used inside classes to refer to the parent class.

class Factory{
    constructor(name){
        this.name=name
    }
    engine(){
        return `This company ${this.name} uses Rolls Royce engine..`
    }
}
class Plane extends Factory{
    constructor(name,model){
        super(name);
        this.model=model
    }
    engine(){
        return super.engine() +"example of super usage in methods.."
    }
}
let myPlane = new Plane(`Airbus`,`A315`)
console.log(`This is a factory of ${myPlane.name} ${myPlane.model} ${myPlane.engine()}`)


