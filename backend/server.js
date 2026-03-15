//start server



const app = require('./src/app');
const dotenv = require('dotenv');
const connectDB = require('./src/db/db');

dotenv.config();

// DB connect
connectDB();





// Server port (env ya fallback 3000)
const port = process.env.PORT || 3000;

app.get('/', (req, res) => res.send('final year project'));

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
