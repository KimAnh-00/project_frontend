import express from 'express';
import cors from 'cors';
import { ConnectionString } from './db';
import router from './routes/category.route';

const app = express();

app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));

app.use(express.json());

app.use('/category', router);
ConnectionString.initialize()
  .then(() => {
    app.listen(3000, () =>
      console.log('Server running on http://localhost:3000')
    );
  })
  .catch((err) =>
    console.error('Data Source initialization failed:', err)
  );