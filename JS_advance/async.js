console.log("Synchronous ...")
setTimeout(() => {
    console.log("Asynchronous ...")
}, 4000);
for (let index = 0; index < 10; index++) {
    console.log(index);
    
}