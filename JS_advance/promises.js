function promise(){
    
    return new  Promise((resolve,reject)=>{ //it only erssolve and reject a value once
        setTimeout(() => {
            let obj = false;
            if(obj){
                resolve("data fetched")
            }
            else{
                reject( new Error("errorrrrrrrrrrrrrrrrrrrr.."))
            }
        }, 1000);
    })
}

//consume promise
promise()
    .then((data)=>{ //callback
        console.log(data);
        return data.toUpperCase()

    })
    .then((value)=>{
        console.log(value);

    })
    .catch((data)=>{
        console.error(data);
        
    })