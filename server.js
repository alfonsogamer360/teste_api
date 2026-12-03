import 'dotenv/config';
import express, { text } from 'express';

const port = process.env.PORT
const app = express();

app.use(express.json())

app.get("/teste", (req, res) => {
    res.json({
        teste: "Olá Internet"
    })
})

app.listen(port)