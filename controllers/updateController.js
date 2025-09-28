const todo = require('../models/todo');


const takeTask = async (req,res)=>{
    try{
        const task = await todo.findByPk(req.params.id);
        if(!task){
            res.send("Request is is not there");
        }
        res.render('update',{task});
    }
    catch(err){
        res.status(500).send("Error in update form");
    }
}

const updateTask = async (req,res)=>{
    console.log("Update Task");
    try{
        const {task_name,desc} = req.body;
        await todo.update(
            {taskName:task_name,description:desc},
            {where:{id:req.params.id}}
        );

        res.redirect('/tasks/dashboard');
    }
    catch(err){
        res.status(500).send("Error updating");
    }
}

module.exports = {takeTask,updateTask}
