const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

app.get('/', (req, res) => {
  res.send('Server is Running!');
});

io.on("connection", (socket) => {
  console.log("User Connected: " + socket.id);

  socket.on("join_room", (roomId) => {
    socket.join(roomId);
    socket.to(roomId).emit("user_joined", socket.id);
  });

  socket.on("signal", (data) => {
    io.to(data.target).emit("signal", {
      sender: socket.id,
      ...data
    });
  });
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});