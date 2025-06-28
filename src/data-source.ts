import { Client } from "./entities/Client";
import { Banker } from "./entities/Banker";
import { Transaction } from "./entities/Transaction";
import { DataSource } from "typeorm";

const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'gevkeren',
  password: undefined,
  database: 'typeorm',
  entities: [Client, Banker, Transaction],
  synchronize: true,
});

export default AppDataSource;