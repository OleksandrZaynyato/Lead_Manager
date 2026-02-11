import 'dotenv/config';
import express from 'express';
import * as mongoose from "mongoose";

import Lead from './Lead.model.js';
import {router} from "./lead.routes.js";

const app = express();

app.use(express.json());

app.get('/hello', (req, res) => {
  res.send('Hello, World!');
});

await mongoose.connect(process.env.MONGO_URI, {}).then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('Error connecting to MongoDB:', err);
});

app.use('/api', router)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});