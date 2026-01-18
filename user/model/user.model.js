import mongoose from "mongoose";

const userDB = mongoose.Schema({
    name:{
        type: String,
        required: [true,'please enter your name']
    },
    email:{
        type:String,
        required:[true,'please enter your email'],
        unique:true
    },
    password:{
        type:String,
        required:[true, 'please enter your password']
    },
    socketId:{
        type:String,
    }
})

const USERDB = mongoose.model('USERDB', userDB)

export default USERDB