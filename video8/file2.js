const { a } = require("./file1");
const { a: x } = require("./file3");
// const { add } = require("./utils/add");
// const { subs } = require("./utils/subs");
const { add, subs } = require("./utils");

// console.log(a, x);

console.log(add(a, x));
console.log(subs(a, x));
