let computer={core: 12}
let lenovo ={screen:`oled`,
    __proto__:computer  //access the protoype of computer
}
console.log("computer ", computer.__proto__)    //no access to it , so nothing is getting overwritten.
console.log("lenovo ", lenovo.__proto__)

//!modern way

let genericCar={tyres:4}
let tesla={driver:`AI`}
//or
let supra={}
supra.property1={   //add an object inside an object
    engine:`v8`
}

// much modern way to access the code as you dont have to hunt down the object like lenovo to add __proto__.
Object.setPrototypeOf(tesla,genericCar);
console.log(`tesla `, Object.getPrototypeOf(tesla))
