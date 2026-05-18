const { MongoClient } = require('mongodb')
let dbConnectionUrl = 'mongodb://localhost:27017'// if it fails use this ip mongodb://127.0.0.1:27017
const client = new MongoClient(dbConnectionUrl)

let dbConnection=async()=>{
    await client.connect();
    let db = client.db("mongodbproject_Database")
    return db;
}

module.exports = {dbConnection}