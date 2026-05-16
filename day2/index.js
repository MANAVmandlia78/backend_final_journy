let http = require("http")
const { json } = require("stream/consumers")

let server = http.createServer((req,res)=>{
    if(req.url=="/news"){
        let obj = {
            status:1,
            data:[
                {
                    newstitle:"manav",
                    newsDes:"manavs got caught"
                },
                {
                    newstitle:"kitty",
                    newsDes:"kitty is black"
                }
            ]
        }

        res.end(JSON.stringify(obj))
    }
    if(req.url=="/about"){

    }
    if(req.url=="/course"){
        
    }

    if(req.url=="/"){
        res.end("hello from server")
    }
})

server.listen("8000")

