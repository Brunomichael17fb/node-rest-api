const http = require('node:http');

http.createServer(function (request, reponse) {

 reponse.writeHead(200, {'content-type': 'text/html; charset=utf-8'} );
 reponse.end('<h1>Hello, Client!</h1>');




}).listen(3000);