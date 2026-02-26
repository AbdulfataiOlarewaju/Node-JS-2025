
function delay(time) {
    return new Promise((resolve) => setTimeout(resolve, time))
}

async function delayGreet(name)  {
    await delay(2000)
    console.log(name);
    
}

delayGreet('Abdulfatai')


function division(a, b) {
    try {
        if(b === 0) {
            throw new Error("Division by zero is not allowed");
            
        } else {
            return a/b
            
        }
        
    } catch (error) {
        console.error('error:', error);
        
    }
}

async function performDivision() {
    console.log(await division(10, 2));
    console.log(await division(10, 0));
    
    
}

performDivision()