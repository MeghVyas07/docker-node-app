const http = require('http');
const port = 3000;
const requestHandler = (req, r) => {
    r.end('hello from Megh Vyas!');
};
const server = http.createServer(requestHandler);
server.listen(port,()=>{
    console.log(`server is on ${port}/`);
});