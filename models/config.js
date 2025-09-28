const {Sequelize, DataTypes} = require('sequelize');

const db = new Sequelize('TODO','root','Sagar@123',{
    host:'localhost',
    port:3363,
    dialect:'mysql',
})

let connection = ()=>{
    db.authenticate().then(()=>{
        console.log("Data Base Connected");
        
    }).catch(()=>{
        console.log("Error in database connection");
    })
}

connection()
module.exports = {db,DataTypes};