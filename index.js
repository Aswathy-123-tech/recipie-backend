// import json-server
const jsonServer = require('json-server')

// 5.import cors
const cors = require("cors")

// create a server using json-server
const server = jsonServer.create()

// setup a middleware
const middleware = jsonServer.defaults()

// setup routes
const route = jsonServer.router("db.json")

// 6.implementing use
server.use(cors())
server.use(middleware)
server.use(route)

// 7.create a port 
const PORT = process.env.PORT || 3000 

// 8.start the server 
server.listen(PORT,()=>{
    console.log("server running in port",PORT);
    
})