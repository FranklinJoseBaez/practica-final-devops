
const test = require('node:test');
const assert = require('node:assert');
const server = require('../index');

test('La aplicación debe responder con código HTTP 200', async () => {
    const address = server.address();
    const response = await fetch(`http://localhost:${address.port}`);

    assert.strictEqual(response.status, 200);
});

test('La aplicación debe mostrar Hola Mundo', async () => {
    const address = server.address();
    const response = await fetch(`http://localhost:${address.port}`);
    const content = await response.text();

    assert.match(content, /Hola Mundo/);
});

test('La aplicación debe responder con contenido HTML', async () => {
    const address = server.address();
    const response = await fetch(`http://localhost:${address.port}`);

    assert.match(
        response.headers.get('content-type'),
        /text\/html/
    );
});

test('Cerrar el servidor después de las pruebas', async () => {
    await new Promise((resolve, reject) => {
        server.close(error => {
            if (error) reject(error);
            else resolve();
        });
    });
});
