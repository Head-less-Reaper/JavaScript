fetchData = function (){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve({website:'chai&code' , url:"https://www.chaicode.com/"})
        }, 2000);
    })
}
//async await
async function getData() {
    try {
        console.log("fetching data ...")
        const user = await fetchData()
        console.log(user);
    } catch (error) {
        console.log("Error in fetching Data" , error)
    }
}

getData();