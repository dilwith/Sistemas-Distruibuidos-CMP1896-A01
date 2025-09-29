// server_forked.js
const net = require('net');
const { fork } = require('child_process');

const PORT = 3000;

const server = net.createServer();

server.on('connection', (socket) => {
    const remoteAddress = `${socket.remoteAddress}:${socket.remotePort}`;
    console.log(`[Pai] Nova conexão do cliente: ${remoteAddress}`);

    // Cria um novo processo filho para lidar com a conexão do cliente
    const worker = fork('./worker_forked.js');

    // Envia o socket para o processo filho.
    // O terceiro argumento 'socket' é o handle que será transferido.
    worker.send({}, socket);
});

server.listen(PORT, () => {
    console.log(`Servidor FORKED rodando na porta ${PORT}`);
});