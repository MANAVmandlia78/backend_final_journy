const {addToCart, changeqty, name} = require("./cartmodule")

console.log("welcome to WS")
const l = [10,20,30,40,50]
l.forEach((v,i)=>{
  console.log(v,i)  
})

console.log(addToCart())
console.log(changeqty())
console.log(name)