// Promise is a built-in object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
// A Promise is in one of these states:
// - pending: initial state, neither fulfilled nor rejected.
// - fulfilled: meaning that the operation completed successfully.
// - rejected: meaning that the operation failed.


// it is a better way of writing callback


function delay(time) {
    return new Promise((resolve) =>setTimeout(resolve, time))
}

console.log('Promise lecture start');

delay(2000).then(()=> console.log('after 2 seconds promise resolved'))


console.log('Promise lecture end');

function division(a, b) {
    return new Promise((resolve, reject) => {
        if(b === 0){
            reject('Division by zero is not allowed')
        }else {
            resolve(a/b)
        }
    })
}
// division(10, 2).then(result => console.log(result, 'result')).catch(err => console.log(err, 'error occurred'));
division(10, 0).then(result => console.log(result, 'result')).catch(err => console.log(err, 'error occurred'));



