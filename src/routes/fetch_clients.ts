import express from 'express';
import { Client } from '../entities/Client';
import AppDataSource from '../data-source';

const router = express.Router();

router.get("/api/clients", async (req, res) => {
  const clients = await AppDataSource
    .createQueryBuilder()
    .select('client.first_name')
    .addSelect('client.last_name')
    .addSelect('client.balance')
    .from(Client, "client")
    .leftJoinAndSelect('client.transactions', 'transaction')
    // .where('client.balance >= :balance', { balance: 100 })
    .getMany();

  res.json(clients);
});

export { router as fetchClientsRouter };