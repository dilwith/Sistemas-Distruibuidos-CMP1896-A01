// server_event_driven.js
const net = require('net');

const PORT = 3000;

// Cria o servidor. O callback é executado para cada nova conexão.
const server = net.createServer((socket) => {
    const remoteAddress = `${socket.remoteAddress}:${socket.remotePort}`;
    console.log(`[Event Loop] Nova conexão do cliente: ${remoteAddress}`);

    // Evento 'data' é emitido quando dados são recebidos
    socket.on('data', (data) => {
        const receivedMessage = data.toString().trim();
        console.log(`[Event Loop] Mensagem recebida de ${remoteAddress}: ${receivedMessage}`);

        // Envia a resposta de eco para o cliente
        socket.write(`Eco: ${receivedMessage}\n`);
    });

    // Evento 'end' é emitido quando o cliente encerra a conexão
    socket.on('end', () => {
        console.log(`[Event Loop] Conexão com ${remoteAddress} encerrada.`);
    });

    // Lida com erros de conexão
    socket.on('error', (err) => {
        console.error(`[Event Loop] Erro no socket: ${err.message}`);
    });
});

server.listen(PORT, () => {
    console.log(`Servidor ORIENTADO A EVENTOS rodando na porta ${PORT}`);
});