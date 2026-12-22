const express = require('express')
const app = express()
const mysql = require('mysql2')
app.use(express.json());

const table = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"practice"
})

app.post('/adduser',(request,response)=>{
    const {name,city}=request.body
    const sql = "select * from practice"

     table.query(sql, (error, result) => {
        if (error) {
            console.log("❌ Query error:", error.message);
            res.status(500).send("Database query failed");
        } else {
            console.log("✅ Query success");
            res.json(result); 
        }
    });
})
table.connect((err)=>{
    if (err){
        console.log("database error");
    }
    else{
        console.log("sucessfully connected");
    }
})

app.get("/kiran" , (req,res)=>{
    const date = new Date()
    res.send(`Today ${date}`);
    
})

app.listen(4000,()=>{
    console.log("Server is running on Port 4000");
})
