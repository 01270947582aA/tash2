const express=require ('express');
const { connect } = require('mongoose');
const { default: connectMongo } = require('./config/conectmango');

import dotenv from "dotenv";
import connectMongo from "./config/connectMongo.js";

dotenv.config();
const app = express();


connectMongo();


app.get("/", (req, res) => {
  res.send("Server is running and DB connected!");
});


app.use(express.json());
const user =[];
connectMongo();

app.get('/hello', (req,res)=>{
res.send('hello woled');
});
app.get('/users', (req,res)=>{ 
    if(users.length ==0){
        res.status(404).send('user not found');
        return;
    }
res.status(200).send(user);

});
app.post('/users', (req,res)=>{
    const user=req.body;
    const finduser=users.findindex((x)=> x.id=== user.id);
    if(finduser){
        res.status(400).send("user alreda exisit");
        return;
    }
    users.push(user);
res.status(201).send('send creat');
});
app.delete('/users/:id',(req,res)=>{
const {id}=req.params;
const findindex=users.findIndex((x)=> x.id);
if(findindex==-1){
     res.status(400).send("user not found");
     return;
}
user.splice(findindex,1)
res.status(200) .send('user delet sucssfle');
})
app.listen(3000,()=>{
console.log("sarted in prt 3000");
});