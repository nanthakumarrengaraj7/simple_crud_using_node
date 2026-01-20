const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const route = require('./routes/userRoute');
dotenv.config();
const app = express();
app.use(express.json())
app.listen(process.env.PORT, () => {
    console.log(`app listening on port ${process.env.PORT}`)
})

mongoose.connect(process.env.DB_URL).then(() => {
    console.log(`Db Connected Successfully!`);
}).catch((err) => console.log(err.message))

app.use('/api/crud', route)