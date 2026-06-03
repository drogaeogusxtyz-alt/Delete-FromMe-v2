case 'apagarminhasmensagens': {
    const threeHoursAgo = (Date.now() / 1000) - (3 * 60 * 60);

    let messageStore = readMessageStoreSync();

    const messagesToDelete = messageStore.filter(msg => {
        return (
            msg.key.remoteJid === from &&
            msg.messageTimestamp >= threeHoursAgo
        );
    });

    if (messagesToDelete.length === 0) {
        escrever('Nenhuma mensagem encontrada nas últimas 3 horas.');
        break;
    }

    let deletedCount = 0;

    for (const msg of messagesToDelete) {
        try {
            await client.sendMessage(from, {
                delete: msg.key
            });

            deletedCount++;

            console.log(`[DELETE] ${msg.key.id}`);

            messageStore = messageStore.filter(
                storedMsg => storedMsg.key.id !== msg.key.id
            );

        } catch (error) {
            console.error(`Erro ao apagar ${msg.key.id}:`, error);
        }
    }

    writeMessageStoreSync(messageStore);

    escrever(`${deletedCount} mensagens apagadas para todos.`);

    break;
}