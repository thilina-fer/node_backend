import express from 'express';
import customerRoutes from './routes/CustomerRoutes';
import itemRoutes from './routes/ItemRoutes';

const app = express();
const port = 3000;

app.use(express.json());
app.use('api/v1/customer', customerRoutes);
app.use('api/v1/item', itemRoutes);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
