import mysql from 'mysql2'
import express from "express";
const connection=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"7295819906",
    database:"Inventory_system"
});
connection.connect((err)=>{
    if(err) throw err;
    console.log("Mysql is connected")
})


export default connection;