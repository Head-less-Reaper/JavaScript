fetchData = function(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve("data fetched")
        }, 2000);
    })
}

commentData = function(){
    return new Promise ((resolve,reject)=>{
        setTimeout(()=>{
            resolve("just a simple comment ...")
        },4000)
    })
}

display = async function () {
    try {
        // const a =await fetchData();
        // const b= await commentData();
        // console.log(a , b)
        const [a,b] = await Promise.all([fetchData(),commentData()])
        console.log(a , b)
    } catch (error) {
        throw new Error("Error in your code")
    }
}

display();