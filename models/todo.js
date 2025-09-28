const {db:model, DataTypes} = require('./config');

const task=model.define(
    'Task',
    {
        taskName:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        description:{
            type:DataTypes.TEXT,
            allowNull:false,
        }
    }
);
(async ()=>{
    try{
        await task.sync();
        console.log("Task table created Successfully")
    }
    catch(err){
        console.log(err);   
    }
})();

module.exports=task;