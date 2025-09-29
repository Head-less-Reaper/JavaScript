function promise(){
    
    return new  Promise((resolve,reject)=>{
        setTimeout(() => {
            let obj = false;
            if(obj){
                resolve("data fetched")
            }
            else{
                reject( new Error("errorrrrrrrrrrrrrrrrrrrr.."))
            }
        }, 4000);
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