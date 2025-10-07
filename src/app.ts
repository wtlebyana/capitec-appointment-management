import express, { Application } from 'express';
const mainRouter = require('./route'); // CommonJS require for router
import cors from 'cors';

const app: Application = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use('/api/v1', mainRouter);

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
