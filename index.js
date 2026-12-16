const express = require("express");
const path = require('path');
const student = require("./models/students-model");
const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/CrudOperation")

.then(()=>{
    console.log("Connected to mongoDB");
})
.catch((error)=>{
    console.log("Error connecting to mongoDB")
})

const app = express();

app.set('view engine', 'ejs')
// Serve static files (CSS, images, etc.)
app.use(express.static(path.join(__dirname, 'CSS')));


app.use(express.urlencoded({extended: true}));

app.listen(3000,()=>{
    console.log("Connected succesfully on port 3000....");
})

app.get('/', async (req,res)=>{
    const stud = await student.find();
    res.render('home', {stud});
})

app.get('/Add-Students', (req,res)=>{
    res.render('add-students');
})
app.post('/Add-Students', async(req,res)=>{
     await student.create(req.body)
     res.redirect('/');
     
})


app.get('/Update-Students/:id', async(req,res)=>{
    const stud = await student.findById(req.params.id)
    res.render('update-students', {stud});
})
app.post('/Update-Students/:id', async(req,res)=>{
    await student.findByIdAndUpdate(req.params.id, req.body)
    res.redirect('/');
})


app.get('/Show-Students/:id', async(req,res)=>{
    const stud = await student.findOne({_id:req.params.id})
    res.render('show-students', {stud});
})

app.get('/Delete-Students/:id', async(req,res)=>{
    await student.findByIdAndDelete(req.params.id, req.body)
    res.redirect('/');
})
