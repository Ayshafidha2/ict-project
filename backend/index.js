//import
const express = require("express")
require("./connection")
var empmodel = require("./models/employee")
var cors = require('cors')

//initialise
const app = express()
//mid
app.use(express.json())
app.use(cors())

//api create
app.get("/", (req, res) => {
    res.send("hello world")
})

// add api
app.post("/add", async (req, res) => {
    try {
        await empmodel(req.body).save()
        res.send("data added")
    } catch (error) {
        console.log(error)
        
    }
})
app.get("/view", async (req, res) => {
    try {
        const  val=await empmodel.find()
        res.send(val)
          
        }
    catch (error) {
        console.log(error)
        }
    }
)
//delete findBYIdAndDelete
app.delete("/remove/:id", async (req, res) => {
    try {
        await empmodel.findByIdAndDelete(req.params.id)
        res.send("data deleted")
    }
    catch (error) {
        console.log(error)
    }
    }
    )
//update findByIdAndUpdate
app.put("/update/:id", async (req, res) => {
    try {
        await empmodel.findByIdAndUpdate(req.params.id, req.body)
        res.send("data updated")
    }
    catch (error) {
        console.log(error)
    }
            

    
})
//port setting
app.listen(3004, () => {
    console.log("server is running on port 3004")
})