function proto1(name){
    this.name=name
}

proto1.prototype.proto2 = function(){
    console.log(this.name)
}

let exmpl=new proto1("Tera bhai Seedhe Maut !!!")
exmpl.proto2();