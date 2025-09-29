// client.js
const net = require('net');
const readline = require('readline');

const PORT = 3000;
const HOST = '127.0.0.1';

const client = new net.Socket();

client.connect(PORT, HOST, () => {
    console.log('Conectado ao servidor!');
    console.log('Digite suas mensagens e pressione ENTER para enviar. Digite "SAIR" para fechar.');

    // Permite ler input do terminal
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    rl.on('line', (line) => {
        if (line.toUpperCase() === 'SAIR') {
            client.end();
            rl.close();
        } else {
            client.write(line);
        }
    });
});

client.on('data', (data) => {
    console.log(`Servidor respondeu: ${data.toString().trim()}`);
});

client.on('close', () => {
    console.log('Conexão encerrada.');
    process.exit(0);
});

client.on('error', (err) => {
    console.error(`Erro de conexão: ${err.message}`);
});