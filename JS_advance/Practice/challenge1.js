function simulateMultipleTasks() {
    let n=0;
    while(n<3){
        let a=n;
        setTimeout(function(){
            console.log(`Task ${a+1} finished`)
        }, 1000 + a * 1000);
        n++;
    }
    
}

simulateMultipleTasks();

