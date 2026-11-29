const EventEmmitter = require("events");
// creating an instance of the class we just imported

// This is the observer pattern where

const myEmmitter = new EventEmmitter();
// In real life it is best practice to create a new class to inherit from the node event emitter


// class inheritance
class Sales extends EventEmmitter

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
