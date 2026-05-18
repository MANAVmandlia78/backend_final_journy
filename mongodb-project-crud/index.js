let express = require("express");
const { dbConnection } = require("./DBconnection");
let app = express();

app.use(express.json())

app.get("/student-read",async(req,res)=>{
     let mydb = await dbConnection();
    let studentCollection=mydb.collection("students")
    let data = await studentCollection.find().toArray();
     let resObj = {
        status:1,
        msg:"student list",
        data
    }
    res.send(resObj)
})

app.post("/student-insert",async(req,res)=>{
    let mydb = await dbConnection();
    let studentCollection=mydb.collection("students")

    let obj = {
        sName:req.body.sName,
        sEmail:req.body.sEmail
    }
    console.log(obj)
    let insertRes = await studentCollection.insertOne(obj)

    let resObj = {
        status:1,
        msg:"Data insert",
        insertRes
    }
    res.send(resObj)
})

app.listen(8000)