
const todo = require('../models/todo')

const dashboard = async (req,res)=>
{
    try{
        const tasks = await todo.findAll();
        res.render('dashboard',{tasks});
    }
    catch(err){
        res.status(500).send("error");
    }
}
module.exports=dashboard;