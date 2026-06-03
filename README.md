# 🗑️ Comando `apagarminhasmensagens` (versão atualizada)

Este comando permite apagar **todas as mensagens enviadas nas últimas 3 horas** em um grupo do WhatsApp via Baileys.  
A diferença principal desta versão é que **administradores de grupo** podem apagar mensagens de todos os membros, não apenas as próprias.

---

## ⚙️ Como funciona

- As mensagens (enviadas e recebidas) continuam sendo salvas em `message_store.json` via `readMessageStoreSync` e `writeMessageStoreSync`.
- No evento `messages.upsert`, cada mensagem é registrada com os campos: `key`, `messageTimestamp`, `remoteJid`, `fromMe`.
- Ao executar `apagarminhasmensagens`:
  - Filtra mensagens do grupo nas últimas 3 horas.
  - Apaga cada uma via `client.sendMessage({ delete: msg.key })`.
  - Remove do `message_store.json`.
  - Exibe quantas mensagens foram apagadas.

---

## 📝 Exemplo

No chat do bot: apagarminhasmensagens
Saídas possíveis:
- `8 mensagens apagadas para todos.`
- `Nenhuma mensagem encontrada nas últimas 3 horas.`

---

## 🔑 O que mudou

- Antes: apenas mensagens **do próprio usuário** eram apagadas.  
- Agora: se o usuário for **administrador do grupo**, pode apagar mensagens de **todos os membros**.  
- Log atualizado para mostrar `[DELETE] id_da_mensagem` no console.

---

## 🔒 Observações importantes

- O limite de tempo permanece fixo em **3 horas** (ajustável).  
- O bot precisa ser **administrador do grupo** para apagar mensagens de todos.  
- Se o `message_store.json` estiver vazio ou corrompido, nada será apagado.
