// In this task we provide you with the start of a definition for a Shape class. It has three properties: name, sides, and sideLength. This class only models shapes for which all sides are the same length, like a square or an equilateral triangle.

class Shape{
    constructor(name,sides,sideLength){
        this.name=name
        this.sides=sides
        this.sideLength=sideLength
    }
    calcPerimeter(){
        return ` Perimeter of ${this.name} is ${this.sides*this.sideLength}`
    }
}
class Square extends Shape{
    constructor(name,sides,sideLength){
        super(name,sides,sideLength);
        if(this.sides!=4){
            throw new Error (`Not a Square dumb A$$`)
        }
        
        
    }
    calcArea(){
            return `The area of Square is ${this.sideLength*this.sideLength}`
        }
}
let square = new Square("square",4,40);
console.log(square.calcArea());
console.log(square.calcPerimeter());


function getters(){
    this.name = "Ayush"
    Object.defineProperty(this,"name",{
        get:function(value){
            this._name=value;
        }
    })
}
