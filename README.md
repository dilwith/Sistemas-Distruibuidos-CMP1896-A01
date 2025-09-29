Projeto: Servidores Concorrentes - Echo Server
Este projeto implementa um "Echo Server" utilizando três modelos diferentes de concorrência, conforme solicitado na atividade de Sistemas Distribuídos. O objetivo é comparar as abordagens 


Forked, Multithread e Orientada a Eventos.



📜 Descrição dos Servidores
Servidor Forked (server_forked.js)


Como funciona: A cada nova conexão de cliente, o servidor principal cria um processo filho (fork) completamente novo para gerenciar a comunicação com aquele cliente específico.

Servidor Multithread (server_threaded.js)


Como funciona: Para cada cliente que se conecta, uma nova thread de trabalho é iniciada dentro do processo principal para lidar com as mensagens daquela conexão.

Servidor Orientado a Eventos (server_event_driven.js)


Como funciona: Utiliza um único processo e um loop de eventos para gerenciar todas as conexões de forma assíncrona e não-bloqueante. É o modelo padrão do Node.js.

🚀 Como Executar
Pré-requisitos
É necessário ter o Node.js instalado em sua máquina.

-> Passos
Inicie um dos servidores:
Abra um terminal e escolha qual servidor você deseja executar.
    # Para o servidor Forked
    node server_forked.js

    # Ou para o servidor Multithread
    node server_threaded.js

    # Ou para o servidor Orientado a Eventos
    node server_event_driven.js
O servidor irá rodar na porta TCP 3000

-> Conecte um cliente:
Abra um novo terminal (mantenha o servidor rodando no primeiro) e inicie o cliente.
    node client.js

Teste a comunicação:

O cliente irá se conectar ao servidor.

Digite qualquer mensagem no terminal do cliente e pressione 

ENTER para enviar.

O servidor irá processar a mensagem e devolvê-la como resposta (eco).


Para encerrar a conexão, digite SAIR.
Você pode abrir vários terminais e executar 
node client.js em cada um para simular múltiplos clientes simultâneos e observar o comportamento de cada modelo de servidor.





