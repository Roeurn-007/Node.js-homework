import app from './app.js'
import dotenv from 'dotenv'

dotenv.config()
const PORT = process.env.PORT || 3000
const HOST = process.env.HOST || 'localhost'


app.listen(PORT, HOST, (err) => {
    if(err){
        console.log(err.message)
    }else{
        console.log(`Server is running on http://${HOST}:${PORT}`)
    }
})