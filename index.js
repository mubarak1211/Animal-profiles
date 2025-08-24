const express = require("express");
const app = express();
const path = require("path")


app.use(express.static(path.join(__dirname,"public")));
app.set("view engine","ejs");
app.set("views",(path.join(__dirname,"/views")));
const port=5050;


app.listen(port,()=>{
    console.log("server is listening");
})
app.get("/home",(req,res)=>{
    res.render("home.ejs");
})
app.get("/error",((req,res)=>{
    res.render("error.ejs");
}))
app.get("/profiles/:username",((req,res)=>{
    let {username}=req.params;
    let data = require("./data.json");
    let profileData=data[username];
    if(profileData){
    res.render("profiles.ejs",{username,profileData});
    }
    else{
        res.render("error.ejs",{username});
    }
}))
app.get("/help",(req,res)=>{
    res.render("help.ejs");
})