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

app.use(express.json());
app.use(express.static("public"));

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
        res.redirect("/")
        
    })
})
// Delete product

app.get("/delete/:id",(req,res)=>{
    const id=req.params.id;
    let q=`delete from product where id=?`
    connection.query(q,[id],(err,result)=>{
        if(err) throw err;
        res.redirect("/")
    })
})

// Edit Product
app.get("/edit/:id",(req,res)=>{
    const id=req.params.id;
    let q= `select * from product where id=? `
    connection.query(q,[id],(err,result)=>{
        if(err) throw err;
        console.log({result})
        res.render("edit.ejs",{product:result[0]})
    })
})

//Update product
app.post("/update/:id",(req,res)=>{
    const id=req.params.id;
    const {name,quantity,price}=req.body;
    const q=`update product set name = ?, quantity = ?, price = ? where id=?`
    connection.query(q,[name,quantity,price,id],(err,result)=>{
        if(err) throw err;
        res.redirect("/")
    })
})

//Search product
app.get("/search", (req, res) => {
    const search = req.query.q;

    const q = `SELECT * FROM product WHERE name LIKE ?`;
    connection.query(q, [`%${search}%`], (err, result) => {
        if (err) throw err;
        res.render("index.ejs", { product: result });
    });
});


app.listen(3000,()=>{
    console.log("server is running on 3000");
})
