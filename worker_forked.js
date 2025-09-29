// worker_forked.js

// A função 'message' é chamada quando o processo pai envia uma mensagem
process.on('message', (message, socket) => {
    if (!socket) {
        return; // Ignora se não houver socket
    }

    const remoteAddress = `${socket.remoteAddress}:${socket.remotePort}`;
    console.log(`[Filho ${process.pid}] Assumindo o controle do cliente: ${remoteAddress}`);

    // Configura o handler de dados para o socket recebido
    socket.on('data', (data) => {
        const receivedMessage = data.toString().trim();
        console.log(`[Filho ${process.pid}] Mensagem recebida de ${remoteAddress}: ${receivedMessage}`);
        
        // Envia de volta ao cliente exatamente a mesma mensagem recebida [cite: 22]
        socket.write(`Eco: ${receivedMessage}\n`);
    });

    socket.on('end', () => {
        console.log(`[Filho ${process.pid}] Conexão com ${remoteAddress} encerrada.`);
    });

    socket.on('error', (err) => {
        console.error(`[Filho ${process.pid}] Erro no socket: ${err.message}`);
    });
});