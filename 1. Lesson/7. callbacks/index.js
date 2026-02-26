//callbacks are functions that are passed as argument to other functions

// it allows you to delay the oparetion of  code untill excution is completed

const fs = require('fs')

function person(name, callbackfn) {
    console.log(`hello ${name}`);
    callbackfn()

}
 function address(){
        console.log('usa');
        
    }
person('address', address)


fs.readFile('input.txt', 'utf8', (err, data) => {
    if(err) {
        console.error('error reading file', err);
        return;
    }
    console.log(data);
}
)