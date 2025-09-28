const todo = require('../models/todo');


const createTask = async (req,res)=>{
    try{
        const {taskName:name,descName:desc} = req.body;
        await todo.create({taskName:name,description:desc});
        res.redirect('/tasks/dashboard');
    }
    catch(err){
        res.status(500).send("Error Creating Task");
    }
}
module.exports=createTask;
