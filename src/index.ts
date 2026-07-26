import express from 'express';
import type { Express, Request, Response } from 'express';
import cors from 'cors';

import { petsRouter } from './routes/pets.routes.js';

const PORT = 8000;
const app: Express = express();

app.use(cors());

app.use("/pets", petsRouter)

app.use((req: Request, res: Response<{ message: string }>): void => {
  res.status(404).json({ message: 'No endpoint found' });
});

app.listen(PORT, (): void => {
  console.log('Listening on port: ', PORT);
});
