import express from 'express'
import cors from 'cors'
import './config/dotenv.js'
import giftRouter from './routes/gifts.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/gifts', giftRouter)

app.get('/', (req, res) => {
    res.status(200).send('<h1 style="text-align: center; top-margin: 50px;">Unearthed API</h1>')
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`🚀 Server listening on http://localhost:${PORT}`)
})