import express from "express";
import dotenv from "dotenv";
import { db } from "./config/db.js";
import { User } from "./models/user.modal.js";
import bodyParser from "body-parser";
import { Book } from "./models/book.model.js";

let viewData = [];

dotenv.config();

const app = express();
const port = process.env.PORT || 8101;
app.use(bodyParser.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.use(express.static('public'));

//! Main Page Render Route 
app.get('/', (req, res) => {
    return res.render('index');
})

//! Tables Page Render Route 
app.get('/tables', async (req, res) => {
    try {
        let books = await Book.find({})

        return res.render('./pages/tables', {
            books
        });
    } catch (error) {
        console.log(error.message);
        
    }
})

//! Form basic Page Render Route 
app.get('/form-basic', (req, res) => {
    return res.render('pages/form-basic');
})

//! Form basic Page Render Route 
app.post('/form-basic', async (req, res) => {
    try {
        console.log(req.body);

        await Book.create(req.body);
        return res.redirect(req.get('referer') || '/')
    } catch (error) {
        console.log("Error in Book Creation", error);

    }
})

app.get('/book/delete/:id' , async(req,res)=>{
    try {
        await Book.findByIdAndDelete(req.params.id);
        console.log(`Book Deleted!!!`);
        return res.redirect(req.get('referer') || '/');
    } catch (error) {
        console.log(`error is found ${error.message}`);
        return res.redirect(req.get('referer') || '/');
    }
})

app.get('/book/edit/:id' , async(req,res)=>{
    try {
        let book = await Book.findById(req.params.id);
        return res.render('pages/edit-book',{
            book
        })
    } catch (error) {
        return res.redirect(req.get('referer') || '/');
        log(`error is found ${error.message}`);
    }
}
)
app.post('/book/edit/:id' , async(req,res)=>{
    try {
        let book = await Book.findByIdAndUpdate(req.params.id,req.body);
        return res.redirect('/tables');
    } catch (error) {
        return res.redirect('/tables');
        log(`error is found ${error.message}`);
    }
}
)
//! Login Page Render Route 
app.get('/login', (req, res) => {
    return res.render('pages/login');
})

//! Signup Page Render Route 
app.get('/signup', (req, res) => {
    return res.render('pages/signup');
})




//! Error Route
app.listen(port, (err) => {
    if (!err) {
        console.log(`Server is running on http://127.0.0.1:${port}`);
    } else {
        console.log(`Error`);
    }
}) 