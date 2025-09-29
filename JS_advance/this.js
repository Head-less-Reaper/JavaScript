const a ={
    name1 : "ak" ,
    greet(){
        console.log(this.name1) //refering to ak
    }
}

a.greet(); //same memory location

let b= a.greet; //stored in new memory location so context changed
b() //undefined
let c = a.greet.bind({name1:"johnQT"})
c()