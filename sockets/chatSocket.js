const appEvents = require("../events/eventEmitter");

const setupChat = (io) => {

    io.on("connection", (socket) => {

        console.log("User connected:", socket.id);


        // SET USERNAME
        socket.on("setUsername", (username) => {

            if (
                typeof username !== "string" ||
                !username.trim()
            ) {
                socket.emit("errorMessage", "Invalid username");
                return;
            }

            socket.data.username = username.trim().slice(0, 30);

            console.log(
                "Username set:",
                socket.data.username
            );

        });


        // JOIN ROOM
        socket.on("joinRoom", (roomName) => {

            if (
                typeof roomName !== "string" ||
                !/^[a-zA-Z0-9_-]{1,50}$/.test(roomName)
            ) {

                socket.emit(
                    "errorMessage",
                    "Invalid room name"
                );

                return;
            }

            if (!socket.data.username) {

                socket.emit(
                    "errorMessage",
                    "Please set username first"
                );

                return;
            }

            socket.join(roomName);

            console.log(
                socket.data.username,
                "joined room:",
                roomName
            );

            socket.to(roomName).emit("userJoined", {
                username: socket.data.username,
                message: `${socket.data.username} joined the room`
            });

        });


        // SEND MESSAGE
        socket.on("sendMessage", (data) => {

            if (!data || typeof data !== "object") {
                socket.emit("errorMessage", "Invalid message");
                return;
            }

            if (
                typeof data.room !== "string" ||
                typeof data.message !== "string"
            ) {

                socket.emit(
                    "errorMessage",
                    "Invalid message data"
                );

                return;
            }

            if (!socket.data.username) {

                socket.emit(
                    "errorMessage",
                    "Username not found"
                );

                return;
            }

            if (!socket.rooms.has(data.room)) {

                socket.emit(
                    "errorMessage",
                    "Join the room before sending messages"
                );

                return;
            }

            const message = data.message.trim();

            if (!message || message.length > 1000) {

                socket.emit(
                    "errorMessage",
                    "Message must contain 1-1000 characters"
                );

                return;
            }

            const chatMessage = {

                username: socket.data.username,

                message: message,

                room: data.room,

                time: new Date()

            };


            // Broadcast message to room
            io.to(data.room).emit(
                "receiveMessage",
                chatMessage
            );


            // EventEmitter
            appEvents.emit(
                "messageSent",
                chatMessage
            );

        });


        // DISCONNECT
        socket.on("disconnect", () => {

            console.log(
                "User disconnected:",
                socket.id
            );

        });

    });

};

module.exports = setupChat;