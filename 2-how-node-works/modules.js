// console.log(arguments);
// console.log(require("module").wrapper);

// This is the wrapper node uses for our functions...
//("(function (exports, require, module, __filename, __dirname) { ", "\n});");

// module.exports
const C = require("./test-module-1");
const calc1 = new C();
console.log(calc1.add(2, 5));

// exports
// const calc2 = require("./test-module-2");

// using the power of destructuring
const { add, multiply } = require("./test-module-2");
// destrucuting will create a variable called multiply
console.log(multiply(2, 5));

// Caching
// calling the function ("using `()` after the require")
require("./test-module-3")();
require("./test-module-3")();
require("./test-module-3")();
