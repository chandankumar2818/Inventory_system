import express from "express"
import connection from "./database.js"
import path from "path";
import { fileURLToPath } from "url";

const app=express();

const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename)

app.use(express.static(path.join(__dirname,"public")));

app.use(express.urlencoded({extended:true}))
app.set("views engine","ejs");

// Home page show product
app.get("/",(req,res)=>{
    let q=`SELECT * FROM product`;
    connection.query(q,(err,result)=>{
        if(err) throw err;
        res.render("index.ejs",{product:result})
    })
});

// Add product

app.post("/add-product",(req,res)=>{
    const {name,quantity,price}=req.body;
    let q=`insert into product(name,quantity,price)
    values(?,?,?)`;
    connection.query(q,[name,quantity,price],(err,result)=>{
        if(err) throw err;
        console.log(result)
        res.redirect("/")
        
    })
})
// Delete product

app.get("/delete/:id",(req,res)=>{
    const id=req.params.id;
    let q=`delete from product where id=?`
    connection.query(q,[id],(err,result)=>{
        if(err) throw err;
        console.log(result);
        
        res.redirect("/")
    })
})

app.listen(3000,()=>{
    console.log("server is running on 3000");
})

