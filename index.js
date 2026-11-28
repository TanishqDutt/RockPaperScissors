const express = require('express');
const http = require('http');
const ws = require('ws');

const app = express()
const port = 3000


const server = http.createServer(app)
// const wss = new ws.WebSocket({server})



app.set("view engine", "ejs")
app.set("views", "./client")

app.use(express.static("./styles"))
app.use(express.static("./webscripts"))

app.get('/', (req, res) => {
    res.render("index")
})

server.listen(port, () => {
    console.log(`Example app listening on port ${ port }`)
})


