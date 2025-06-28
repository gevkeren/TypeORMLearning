import express from 'express';
import { Client } from '../entities/Client';
import { Banker } from '../entities/Banker';

const router = express.Router();

router.put("/api/banker/:bankerId/client/:clientId", async (req, res) => {
  const { bankerId, clientId } = req.params;

  const banker = await Banker.findOne({
    where: {
      id: parseInt(bankerId),
    },
    relations: ['clients']
  });

  const client = await Client.findOne({
    where: {
      id: parseInt(clientId),
    },
  });

  if (!client || !banker) {
    res.status(404).json({
      msg: "Client or Banker not found"
    });
    return;
  }

  if (!banker.clients) {
    banker.clients = [];
  }

  banker.clients.push(client);

  await banker.save();

  res.json({
    msg: "Banker connected to client successfully",
  });
});

export { router as connectBankerToClientRouter };