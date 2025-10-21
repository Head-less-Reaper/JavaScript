const array1 = [1,2,2,3,4,6,7]
const values = array1.filter ((num)=>{
    return num >2;
})

console.log(values);

const map =array1.map((num)=>{
    return num*10;
})

const reduce =array1.reduce((acc,cuurval)=>{
    return acc+cuurval,0;
})