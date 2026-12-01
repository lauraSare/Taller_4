
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Content-Type-Options': 'nosniff'
    });

    res.end(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>Practica DevSecOps</title>
        </head>
        <body>
            <h1>Practica DevSecOps</h1>
            <p>Aplicacion desplegada correctamente.</p>
            <p>Pruebas de seguridad en proceso.</p>
        </body>
        </html>
    `);
});

server.listen(3000, '0.0.0.0', () => {
    console.log('Servidor iniciado en puerto 3000');
});
