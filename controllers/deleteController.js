const todo = require('../models/todo');


const deleteTask = async (req,res)=>{
    try{
        const taskId = req.params.id;
        const deleted = await todo.destroy(
            {where:{id:taskId},}
        );
        if(deleted){
            return res.redirect('/tasks/dashboard');
        }
    }
    catch(err)
    {
        res.send(err)
    }
}
module.exports=deleteTask