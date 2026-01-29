const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
    },
});

let messageHistory = [];

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // Send old messages to new user
    socket.emit("messageHistory", messageHistory);

    socket.on("message", (data) => {
        messageHistory.push(data);
        io.emit("message", data); // send to all users
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

server.listen(5000, () => {
    console.log("Server running on port 5000");
});
