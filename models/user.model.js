const mongoose= require('mongoose');
const validator=require('validator');

const userSchema= mongoose.Schema({
    firstName:{type:String ,
         required:true},

    lastName:{type:String ,
         required:true},

    email:{type:String ,
        required:true, 
        unique:true,
        validate:[validator.isEmail,'Field Must be an valid email']
    },

    password:{type:String , required:true, minlength: [6, 'Password must be at least 6 characters long']},

})

module.exports=mongoose.model('User',userSchema);