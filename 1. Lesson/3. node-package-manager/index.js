const lodash = require('lodash');


const names = ['abdulfatai', 'ola', 'john'];
const capitalize = lodash.map(names, lodash.capitalize);

console.log(capitalize);
