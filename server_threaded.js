// server_threaded.js
const net = require('net');
const { Worker } = require('worker_threads');

const PORT = 3000;

const server = net.createServer((socket) => {
    const remoteAddress = `${socket.remoteAddress}:${socket.remotePort}`;
    console.log(`[Main Thread] Nova conexão do cliente: ${remoteAddress}`);

    // Cria uma nova thread para lidar com a lógica desta conexão
    const worker = new Worker(`
        const { parentPort } = require('worker_threads');

        parentPort.on('message', (msg) => {
            // Simula algum processamento e devolve a mensagem
            const response = \`Eco: \${msg}\\n\`;
            parentPort.postMessage(response);
        });
    `, { eval: true });

    socket.on('data', (data) => {
        const receivedMessage = data.toString().trim();
        console.log(`[Main Thread] Mensagem recebida de ${remoteAddress}: ${receivedMessage}`);
        
        // Envia a mensagem para a thread de trabalho
        worker.postMessage(receivedMessage);
    });

    // Recebe a resposta da thread de trabalho e envia para o cliente
    worker.on('message', (response) => {
        socket.write(response);
    });

    socket.on('end', () => {
        console.log(`[Main Thread] Conexão com ${remoteAddress} encerrada.`);
        worker.terminate(); // Encerra a thread quando o cliente desconecta
    });

    socket.on('error', (err) => {
        console.error(`[Main Thread] Erro no socket: ${err.message}`);
        worker.terminate();
    });
});

server.listen(PORT, () => {
    console.log(`Servidor MULTITHREAD rodando na porta ${PORT}`);
});