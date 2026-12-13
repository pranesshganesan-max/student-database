const express = require("express")
const path = require("path")
const bcrypt = require("bcryptjs")
const cookieParser = require("cookie-parser")

const app = express();

app.get("/", function(request, response){
    response.sendFile(path.join(__dirname, "..", "Frontend", "signin.html"))
})

app.get("/dashboard", function(request, response){
    response.sendFile(path.join(__dirname, "..", "Frontend", "dashboard.html"))
})

app.listen(4543, function(){
    console.log("Server has started")
})