const EventEmmitter = require("events");
const http = require("http");
// creating an instance of the class we just imported

// This is the observer pattern

// class inheritance
class Sales extends EventEmmitter {
  constructor() {
    super();
  }
}

// In real life it is best practice to create a new class to inherit from the node event emitter
const myEmmitter = new Sales();

// these are the observers
myEmmitter.on("newSale", () => {
  console.log("There was a new sale!");
});

myEmmitter.on("newSale", () => {
  console.log("Customer name : Jawad");
});

// We can also pass arguments to the event listener by passing them as an additional arguments in the emitter
myEmmitter.on("newSale", (stock) => {
  console.log(`There are now ${stock} items left in stock.`);
});

// This is the object that emits the events
myEmmitter.emit("newSale", 9);

/////////////////////////////
// simple server

const server = http.createServer();

server.on("request", (req, res) => {
  console.log("Request Received");
  res.end("Request received");
});

server.on("request", (req, res) => {
  console.log(" Another request 🚀");
});

server.on("close", () => {
  console.log("Server Closed");
});

// lsitening to the server for the events...
server.listen(8000, "127.0.0.1", () => {
  console.log("Waiting for requests");
});
