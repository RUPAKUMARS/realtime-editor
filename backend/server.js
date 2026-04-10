const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

let documentText = ""; // shared state

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Send current document to new user
  socket.emit("load-document", documentText);

  // Receive changes from one user
  socket.on("send-changes", (data) => {
    documentText = data;
    socket.broadcast.emit("receive-changes", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});