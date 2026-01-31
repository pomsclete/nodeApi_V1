const http = require('http');
// ou en utilisant la destructuration
const { add, subtract } = require('./math');

// La cration d'un serveur http basique
const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end(`Opérations !\n 5 + 3 = ${add(5, 3)}\n 5 - 3 = ${subtract(5, 3)}`);

});

// Le serveur ecoute sur le port 
server.listen(3000, () => {
    console.log('Server ecoute à l\'adresse http://localhost:3000/');
})