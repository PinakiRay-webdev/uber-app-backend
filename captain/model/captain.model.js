import mongoose from "mongoose";

const captainDB = mongoose.Schema({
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
    isAvailable:{
        type: Boolean,
        default: false
    }
})

const CAPTAINDB = mongoose.model('CAPTAINDB', captainDB)

export default CAPTAINDB