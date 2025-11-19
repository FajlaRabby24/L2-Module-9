// * common js to esm

// const { a } = require("./file_es2");
// const { a: x } = require("./file_es3.mjs");

// const { add } = require("./utils/add");
// const { subs } = require("./utils/subs");
// const { add, subs } = require("./utils");

// console.log(a, x);

// console.log(add(a, x));
// console.log(subs(a, x));

import { a } from "./file_es2.mjs";
import { a as x } from "./file_es3.mjs";
import utils from "./utils_esm/index.mjs";
console.log(a, x);
console.log(utils.add(a, x));
console.log(utils.biyog(a, x));
