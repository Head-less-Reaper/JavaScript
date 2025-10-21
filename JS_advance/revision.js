function customasync(){
    const obj = 4000;
    return new Promise((res,rej)=>{
        setInterval(() => {
            const index =5000;
                if(index !== obj){
                    res("YoHooooo..")
                }
                else{
                    rej(new Error("Error.."))
                }
                
            
        }, 3000);
    })
}
customasync()
.then((data)=>{
    console.log(data);
    return data.toUpperCase();
})
.then((value)=>{
    console.log(value);
    
})
.catch((data)=>{
    console.log(data);
    
})
