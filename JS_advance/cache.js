function memorise(fn){
    const cache={}
    return function(...args){
        const key= JSON.stringify(args);
        if(cache[key]){
            return cache[key];
        }else{
            const result = fn(...args);
            cache[key] = result;
            return result;
        }
    }
}


function memory(fn) {
    let cache1=[];
    return function (...args){
        for (const i of cache1) {
            if (JSON.stringify(i.args)) {
                return i.result1;
                
            }else{
                const result1=fn(...args);
                cache1.push({ args, result })
                return result1;
            }
        }
    }
}