// adiciona antes do switch. 

const MESSAGE_STORE_FILE = './message_store.json';

function readMessageStoreSync() {
    try {
        if (!fs.existsSync(MESSAGE_STORE_FILE)) return [];
        const data = fs.readFileSync(MESSAGE_STORE_FILE, 'utf8');
        if (data.trim() === '') return [];
        return JSON.parse(data);
    } catch (error) {
        console.error('Erro ao ler o arquivo de armazenamento de mensagens:', error);
        return [];
    }
}

function writeMessageStoreSync(store) {
    try {
        fs.writeFileSync(MESSAGE_STORE_FILE, JSON.stringify(store, null, 2), 'utf8');
    } catch (error) {
        console.error('Erro ao escrever no arquivo de armazenamento de mensagens:', error);
    }
}


// ESSE AQUI TEM Q COLOCAR no "client.ev.on('messages.upsert', async ({ messages }) => {" 

for (const msg of messages) {
    if (!msg.key?.id) continue;

    const messageStore = readMessageStoreSync();

    const alreadyExists = messageStore.some(
        storedMsg => storedMsg.key.id === msg.key.id
    );

    if (!alreadyExists) {
        messageStore.push({
            key: msg.key,
            messageTimestamp: msg.messageTimestamp,
            remoteJid: msg.key.remoteJid,
            fromMe: msg.key.fromMe
        });

        writeMessageStoreSync(messageStore);

        console.log(
            `[STORE] ${msg.key.fromMe ? 'ENVIADA' : 'RECEBIDA'} -> ${msg.key.id}`
        );
    }
}