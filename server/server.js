const dotenv = require('dotenv')
dotenv.config({path: './config.env', quiet: true})
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const globalError = require('./Controllers/errorController')

const todoRouter = require('./routes/todoRoutes')

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/v1/Todo' ,todoRouter)

const url = process.env.DATABASE_URL.replace(
  "<db_password>",
  process.env.DATABASE_PASSWORD
);

mongoose.connect(url, {autoIndex: true})
    .then(() => console.log('DB Connected Successfully'))
    .catch((err) => console.log(`DB Connection Error: ${err}`))


app.use(globalError)

app.listen(3000, () => {
  console.log("App Listening on port 3000");
});
