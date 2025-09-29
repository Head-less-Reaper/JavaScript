class Users{
    constructor(email,password){
        this.email=email
        this.password=password
    }
    get email(){    //getter
        return this._email.toUpperCase()
    }
    set email(value){   //If a getter is being called then the setter should also be called.
        this._email=value   //To set a value we use _ before the variable name as both setter abd constructor this... will try to set the value repatedly which will generate an error of Maximum call stack size. 
    }
}
const user1 = new Users("ak@gamil.com","cm@21")
console.log(user1.email + user1.password);

//using with function

function Pen (company,colour){
    this._company=company
    this._colour=colour

//here we uses the object properties of function to access the getters and setters

Object.defineProperty(this,'company',{
    get: function(){
        return this._company.toUpperCase()
    },
    set: function(value){
        this._company=value
    }
}
)
}
const pen1 =new Pen("Parker","Golden")
console.log(pen1);

//for objects
const cars ={
    engine:"V8",
    brand:'Rolls Royce',
    get _brand(){
        return this._brand.toUpperCase()
    },

    set _brand(value){
        this._brand=value   //_ defines private property
    }
}
const RR=Object.create(cars)
console.log(RR.brand);
