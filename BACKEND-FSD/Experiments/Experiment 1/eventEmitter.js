const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("greet", () => {
    console.log("Hello! Welcome to Node.js EventEmitter.");
});

emitter.on("exit", () => {
    console.log("Exit event triggered. Goodbye!");
});

emitter.emit("greet");
emitter.emit("exit");