import express from 'express'
import { connectDB } from './config/db.js'
import { router } from './routes/productRoute.js'

const app = express()
app.use(express.json())
connectDB()

app.use('/api',router)

app.get('/', (req, res) => {
    res.send('THis is Home route')
})

app.listen(5000, () => {
    console.log(`Server is up...`);
})