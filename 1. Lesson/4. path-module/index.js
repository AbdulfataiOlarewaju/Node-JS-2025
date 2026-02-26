const  path = require("path");

console.log('Directory Name:', path.dirname(__filename));
console.log('File Extension:', path.extname(__filename));
console.log('File Name:', path.basename(__filename));


const joinPath = path.join('/user', 'local', 'bin')
console.log('Joined Path:', joinPath);


const resolvePath = path.resolve('user', 'local', 'bin')
console.log('Resolved Path:', resolvePath);


const normalizedPath = path.normalize('/user.documents/../local/bin/../lib')
console.log('Normalized Path:', normalizedPath);
