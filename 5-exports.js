const names = require('./names')
const sayHI = require('./utils')
const altExports = require('./6-alternative-way_to_Export')
console.log(altExports)

// console.log(names)


require('./mind_grenade')
// const greeting = (name) => {
//     return `hi ${name}`;
// }
// console.log(greeting());

sayHI('SUSAN')
sayHI(names.john)
sayHI(names.peter)