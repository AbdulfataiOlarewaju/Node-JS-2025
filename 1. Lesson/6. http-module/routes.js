
const http = require('http')

const server = http.createServer((req, res) => {
    const url = req.url;
    if(url === '/') {
        res.writeHead(200, {'content-type' : 'text/plain'})
        res.end('Home Page')
    } else if(url === '/about'){
        res.writeHead(200, {'content-type' : 'text/plain'})
        res.end('about page')
    }
    else {
        res.writeHead(404, {'content-type' : 'text/plain'})
        res.end('this page does not exit')
    }
})


const port = 3000;
server.listen(port, () => {
    console.log(`server is now listening to port ${port}`);
})