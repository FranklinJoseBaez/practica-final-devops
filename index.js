
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    if (req.url === '/styles.css') {
        const css = fs.readFileSync(
            path.join(__dirname, 'public', 'styles.css')
        );

        res.writeHead(200, {
            'Content-Type': 'text/css'
        });

        return res.end(css);
    }

    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    res.end(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Hola Mundo - DevOps</title>
            <link rel="stylesheet" href="/styles.css">
        </head>
        <body>
            <main class="container">
                <div class="card">
                    <span class="tag">MI PRIMER PROYECTO DEVOPS</span>
                    <h1>¡Hola Mundo!</h1>
                    <p>Mi primera aplicación DevOps.</p>
                    <div class="status">
                        <span class="dot"></span>
                        Servidor funcionando correctamente
                    </div>
                </div>
                <footer>Desarrollado con Node.js</footer>
            </main>
        </body>
        </html>
    `);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});

module.exports = server;
