require('dotenv').config();

const express = require('express');
const app = express();
const connectDB = require('./DB/db');
const cors = require('cors');
const router = require('./Routers/Router');

app.use(cors());
app.use(express.json());
app.use('/',router);

connectDB();

const PORT=process.env.PORT || 5000
app.listen(PORT,() =>{
    console.log(`You are running on the Port http://localhost:${PORT}`);
});
