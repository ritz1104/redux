const express = require('express')
const cors = require('cors')
const app = express()
app.use(express.json())
app.use(cors())


const users = [
    { id: 1, name: "Ritik" },
    { id: 2, name: "John" }
]

app.get('/api/users',(req,res)=>{
    res.json(users)
})

app.listen(3000,()=>{
    console.log('server chal raha ')
})