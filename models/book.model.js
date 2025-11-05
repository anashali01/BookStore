import mongoose from "mongoose";

const bookSChema = new mongoose.Schema({
    image: {
        type : String,
        require : true
    },
    title : {
        type : String,
        require : true
    },
    price : {
        type : Number,
        require : true
    },
    description : {
        type : String,
        require : true
    }
},{
    timestamps : true
})

export const Book = mongoose.model('Book' , bookSChema);