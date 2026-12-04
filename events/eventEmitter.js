const EventEmitter = require("events");

class AppEventEmitter extends EventEmitter {}

const appEvents = new AppEventEmitter();

// User registered event
appEvents.on("userRegistered", (user) => {

    console.log("EVENT: New User Registered");

    console.log("Username:", user.username);

    console.log("Email:", user.email);

});

// Note created event
appEvents.on("noteCreated", (note) => {

    console.log("EVENT: New Note Created");

    console.log("Title:", note.title);

});

// Chat message event
appEvents.on("messageSent", (data) => {

    console.log("EVENT: Chat Message Sent");

    console.log("User:", data.username);

    console.log("Message:", data.message);

});

module.exports = appEvents;