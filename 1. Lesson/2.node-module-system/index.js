

// module.export -> export functionalty from a module
// require -> import funvtionality from a module

const firstModule = require('./first-module')

console.log(firstModule.add(10, 30));


try {
    console.log('trying to divide by zero');
    // let result = firstModule.divide(0, 0)
    let result = firstModule.divide(0, 10)
    console.log(result);
    
    
} catch (error) {
    console.log('caught an error: ' + error.message);
}

// module wrapper
// (
//     function (exports, require, module, __filename, __dirname) {
//         //your module code goes here
//     }
// )