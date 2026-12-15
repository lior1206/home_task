## HOME TASK

**to run this project you need to run** 
docker compose up -d --build 
you should never commit .env file becouse it has passwords in it (in prod env i would use secrets but i was asked to sed a default user )

**the project includes**
- MySQL database
- Kafka and Debezium
- Node.js consumer
- elasticsearch and fluent-bit for logs 
- Prometheus counter (indented 2 spaces for a sub-bullet)
- Grafana dashboard 



## ADD NOW ROW TO MESSAGES TABLE 
**to add a row via cli i used this command**
docker compose exec db sh -c 'mysql -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE" -e "INSERT INTO messages (text) VALUES (\"hello\");"' 

**to print the log insind the consumer app use** 
docker compose logs consumer 

**the log should look like this**

iorgerbi@unknow home_task % docker compose logs consumer
consumer-1  | {
consumer-1  |   message: 'Consumer connected',
consumer-1  |   name: 'rdkafka#consumer-1',
consumer-1  |   fac: 'BINDING',
consumer-1  |   timestamp: 1797330734390
consumer-1  | }
consumer-1  | {
consumer-1  |   message: "Received rebalance event with message: 'Local: Assign partitions' and 1 partition(s), isLost: false",
consumer-1  |   name: 'rdkafka#consumer-1',
consumer-1  |   fac: 'BINDING',
consumer-1  |   timestamp: 1797330740310
consumer-1  | }
consumer-1  | {"table":"messages","operation":"insert","before":null,"after":{"id":2,"text":"hello"}}


**you can log into grafana and see the changes there**


