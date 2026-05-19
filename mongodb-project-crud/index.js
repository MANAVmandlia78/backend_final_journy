let express = require("express");
const { dbConnection } = require("./DBconnection");
const { ObjectId } = require("mongodb");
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

app.delete("/student-delete/:id",async(req,res)=>{
    let {id} = req.params;
    let mydb = await dbConnection();
    let studentCollection=mydb.collection("students")
    let delRes = await studentCollection.deleteOne({_id: new ObjectId(id)})
    let resObj = {
        status:1,
        msg:"Data deleted",
        delRes
    }
    res.send(resObj)
})

app.put("/student-update/:id",async(req,res)=>{
     let {id} = req.params;
     let {sName,sEmail} = req.body;
     let obj = {
       
    } 
    if(sName!=="" && sName!==undefined && sName!==null){
        obj['sName'] = sName
    }
    if(sEmail!=="" && sEmail!==undefined && sEmail!==null){
        obj['sEmail'] = sEmail
    }
    
     let mydb = await dbConnection();
     let studentCollection=mydb.collection("students")
     let updateRes=await studentCollection.updateOne(
        {
            _id:new ObjectId(id)
        },
        {
$set:obj
        }
    )

    let resObj = {
        status:1,
        msg:"Data Updated",
        updateRes
    }
    res.send(resObj)
    
})

app.listen(8000)