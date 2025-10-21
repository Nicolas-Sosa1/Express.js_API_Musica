import express from 'express'
import rotuteCancion from './routes/rotuteCancion.routes.js'
import rotutePlayList from './routes/rotutePlayList.routes.js'

//PUERTO

const app = express();

const PORT = 8000

//MIDDLEWARE
app.use(express.json())
app.use(express.urlencoded({extended:true}))

//RUTAS

app.use('/api/cancion', rotuteCancion)
app.use('/api/playlist',rotutePlayList)


app.listen(PORT, ()=>{
    console.log(`The server is running on port ${PORT}`)
})