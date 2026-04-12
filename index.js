import express from 'express'
import mongoose from 'mongoose'
import router from './src/routers/router.js'
import authRouter from './src/routers/AuthRouter.js'
const PORT = 5000;
const DB_URL = 'mongodb://localhost:27017/laba1';

const app = express()

app.use(express.json())
app.use('/api', router)
app.use('/api/auth', authRouter)
app.use('/api/auth', authRouter)
app.use(express.static('public'))
async function startApp() {
    try {
        await mongoose.connect(DB_URL);
        app.listen(PORT, () => console.log(' SERVER STARTED ON PORT ' + PORT))
    } catch (e) {
        console.log(e)
    }
}

startApp()