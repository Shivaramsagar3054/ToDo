const express = require('express')
const app = express();
const PORT = 3000
const model = require('./models/config');
const task = require('./models/todo')
const bodyParser = require('body-parser');
const todoRouter = require('./routers/todoRouter');


app.use(bodyParser.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.set('views', './views');



app.use('/tasks',todoRouter);
app.post("/tasks/test", (req, res) => {
    res.send("POST works!");
});

app.listen(PORT,()=>{
    console.log("Server is Running Successfully");
    
})