import { runTask } from './runTasks.js';
import express from 'express';

const runPort = () => {
  const app = express();
  const PORT = 3000;
  console.log('3000');

  app.use(express.json());

  app.use((req, res, next) => {
    console.log(`Time: ${new Date().toLocaleString()}`);
    next();
  });
  app.get('/', (req, res) => {
    res.json({ message: 'Polinochka-wriednolinochka  🥰' });
  });

  app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
      message: 'Something went wrong',
    });
  });

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

await runTask();
runPort();
