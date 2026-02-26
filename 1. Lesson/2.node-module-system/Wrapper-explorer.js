
console.log('node module wrapper explorer');

console.log('__filename in wrapper explorer', __filename);
console.log('__dirname', __dirname)


// module.exports.greet = function(name) {
//     console.log(`Hello ${name}`);
    
// }   // short way

function greet(name) {
    return name
}

module.exports = {
    greet
}

