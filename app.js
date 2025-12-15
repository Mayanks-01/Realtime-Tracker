const express = require('express');
const app = express();
const path = require("path");
const http = require("http");

import { io } from "socket.io-client";
const BACKEND = process.env.REACT_APP_BACKEND_URL || "/";
export const socket = io(BACKEND);

const socketio =  require("socket.io");
const server= http.createServer(app);
const io=socketio(server);


app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")))

io.on("connection", function(socket){
   socket.on("send-location", function(coords){
         io.emit("location-update", {id: socket.id, ...coords});
    });

    socket.on("disconnect", function(){
        io.emit("user-disconnect", socket.id);
    });
})

app.get("/", function (req, res){
    res.render("index");
})

// ...existing code...
// replace last line:
server.listen(3000);
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server listening on ${PORT}`));