let express = require("express")
const { checkToken } = require("./checktokenmiddleware")

let app = express()
app.use(express.json())
// let mytoken = "12345"
// let mypass = "12345"

// let checkToken = (req,res,next) =>{
//     if(req.query.token=="" || req.query.token==undefined){
//         return res.send({
//             status:0,
//             msg:"please fill the token"
//         })
//     }
    
//     if(req.query.token!=mytoken){
//         return res.send({
//             status:0,
//             msg:"please fill the Correct token"
//         })
//     }
//     next();
// }

// app.use(checkToken)

// app.use((req,res,next)=>{
//     if(req.query.pass=="" || req.query.pass==undefined){
//         return res.send({
//             status:0,
//             msg:"please fill the password"
//         })
//     }
    
//     if(req.query.pass!=mypass){
//         return res.send({
//             status:0,
//             msg:"please fill the Correct password"
//         })
//     }
//     next();
// })

app.get("/",(req,res)=>{
    res.send({status:1,msg:"HOME PAGE API"})
})

app.get("/news", checkToken ,(req,res)=>{
    res.send({status:0,msg:"no news found"})
})

app.get("/products",(req,res) =>{
    res.send({status:1,msg:"product API"})
})

app.get("/news/:iddd",(req,res)=>{
    let currentid = req.params.iddd
    res.send("news detail API "+ currentid)
})

app.post("/login",(req,res) =>{
    console.log(req.body)
    res.status(200).json({
        status:1,
        msg:"login API",
        bodydata:req.body,
        querydata:req.query
    })
    // res.send(
    //     {
    //         status:1,msg:"login API",
    //         bodydata:req.body,
    //         querydata:req.query
    //     })
})

app.listen("8000")