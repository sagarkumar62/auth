import app from './src/app.js';
import config from './src/config/config.js';
import connectDB from './src/config/db.js';

const PORT = config.PORT || 5000;

async function startServer() {
  try {

    await connectDB();

    app.listen(config.PORT, () => {
  console.log(`Server is running on port ${config.PORT}`);
});
    } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  } 
}

startServer();

