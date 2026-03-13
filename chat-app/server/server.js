const express = require("express");
const http =require("http");
const {Server} = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server,{
    cors:{
        origin : "http://localhost:3000",
        methods : ["POST","GET"]
    }
});

io.on("Connection",(socket)=>{
    console.log("User Credentials-",socket.id);

    socket.on("Send message",(data)=>{
        io.emit("recived message:",data);
    });

    socket.on("Disconnect",()=>{
        console.log("User Disconnected");
    });
});

server.listen(5000 ,()=>{
    console.log("Server running on port 5000");
});