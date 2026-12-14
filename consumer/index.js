const {kafka} = require("@confluentinc/kafka-javascript").KafkaJS;
const client = require("prom-client");
const http = require("http");




const changes_count = new client.Counter({
    name: 'total_db_changes',
    labelNames: ['table', 'operation'],
});
for (const operation of ['insert', 'update', 'delete']) {
    changes_count.inc({table: 'messages', operation},0);
}




const kafka = new kafka({
  KafkaJS: { brokers: [process.env.KAFKA_BROKER] }
});

const consumer = kafka.consumer({
    
    
   KafkaJS:{groupId: 'consumer-group', fromBeginning: true}
 });



async function handleMessage({ message }) {
    if (!message.value) return;

    try {
        const event = JSON.parse(message.value.toString());
        const change ={
            table: event.source.table,
            operation: operations[event.op] ?? event.op,
            before: event.before,
            after: event.after,
        };
        console.log(JSON.stringify(change));
        changes_count.inc({table: change.table, operation: change.operation});
    }catch (err){
        console.error('couldd not parse message:', err.message);
    }

}
http.createServer(async (req, res) => {
    if (req.url === '/metrics') {
        res.writeHead(404);
        return res.end();
}
res.setHeader('Content-Type', client.register.contentType);
res.end(await client.register.metrics());
}).listen(9100);

 async function main() {
    await consumer.connect();
    await consumer.subscribe({ topic: 'app.${DB_NAME}.messages'});
    await consumer.run({eachMessage: handleMessage});  
 }
 main ().catch(console.error);

