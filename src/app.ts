import express from 'express';
import cors from 'cors';
import { createClientRouter } from './routes/create_client';
import { createBankerRouter } from './routes/create_banker';
import { createTransactionRouter } from './routes/create_transaction';
import { connectBankerToClientRouter } from './routes/connect_banker_to_client';
import { deleteClientRouter } from './routes/delete_client';
import { fetchClientsRouter } from './routes/fetch_clients';

const app = express();

// Enable CORS for all routes
app.use(cors());

app.use(express.json());
app.use(createClientRouter);
app.use(createBankerRouter);
app.use(createTransactionRouter);
app.use(connectBankerToClientRouter);
app.use(deleteClientRouter);
app.use(fetchClientsRouter);

export default app;
