import app from './app.js';
import connectDB from './utils/db.js';
import { PORT } from './config/config.js';

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
};

startServer();