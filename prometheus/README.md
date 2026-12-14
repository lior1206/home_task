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
