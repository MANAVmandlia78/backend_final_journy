let express = require('express')
let mongoose = require('mongoose')
let enquiryModel = require('./models/enquiry.model')
require('dotenv').config()


let app = express();
app.use(express.json());
app.post("/api/enquiry-insert",(req,res)=>{
    let {sName,sEmail,sPhone,sMessage} = req.body;
    let enquiry=new enquiryModel({
        name:sName,
        email:sEmail,
        phone:sPhone,
        message:sMessage
    })
    enquiry.save().then(()=>{
        res.send({status:1,message:"enquiry saved succesfully"});
    }).catch((err)=>{
        res.send({status:0,message:"enquiry Nott... saved succesfully",error:err})
    })

})

app.get("/api/enquiry-list",async(req,res)=>{
let enquirylist = await enquiryModel.find();
res.status(200).json({status:1,message:"Enquiry list",data:enquirylist})
})

app.delete("/api/enquiry-delete/:id",async (req,res)=>{
    let enquiryid=req.params.id;
    let deleteEnquiry=await enquiryModel.deleteOne({_id:enquiryid});
    res.send({status:1,message:"Enquiry deleted successfully",id:enquiryid,delRes:deleteEnquiry})
})

app.put("/api/enquiry-update/:id", async (req, res) => {
    let enquiryId = req.params.id;
    let { sName, sEmail, sPhone, sMessage } = req.body;
    let updateObj = {
        name: sName,
        email: sEmail,
        phone: sPhone,
        message: sMessage
    }
    let updateRes = await enquiryModel.updateOne(
        { _id: enquiryId },
        {
            $set: updateObj
        }
    )
    res.send({
        status: 1,
        message: "Enquiry updated successfully",
        updateRes
    })
})

mongoose.connect(process.env.DBURL).then(()=>{
    console.log("Connected to MongoDB")
    app.listen(process.env.PORT,()=>{
        console.log("Server running on port "+process.env.PORT)
    })
})