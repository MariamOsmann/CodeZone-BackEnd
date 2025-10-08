const User = require('../models/user.model.js');
const httpServerText = require ('../utils/httpServerText.js');
const asyncWrapper = require('../middleWares/asyncWrapper.js');
const appError = require('../utils/appError.js');
const sendEmail = require("../utils/sendEmail.js");
const bcrypt=require('bcryptjs');


const getAllUsers = async(req,res)=>{
    const query = req.query;
    const limit = query.limit || 10 ;
    const page = query.page || 1;
    const skip = (page - 1) * limit;
    
    const users=await User.find({},{"__v":false,"password":false}).limit(limit).skip(skip);
    console.log(users)
    res.json({status: httpServerText.SUCCESS ,data:{users}});
}

const register=asyncWrapper(async(req,res,next)=>{
    const {firstName,lastName,email,password}=req.body;
    const oldUser= await User.findOne({email:email})
    if(oldUser){
        const error=appError.create('User Already Exist. Please Login',400,httpServerText.FAIL);
        return next(error);
    }
    const hashedPassword=  await bcrypt.hash(password,10);
    const newUser=new User({
    firstName,
    lastName, 
    email,
    password : hashedPassword
})
await newUser.save();
await sendEmail(
     email,
    "Thank you for registering",`Hi ${firstName}, thanks for registering with us!`,
    `<h1>Welcome, ${firstName}!</h1><p>Thank you for registering in our platform </p>`
  );
res.json({status: httpServerText.SUCCESS , data:{user:newUser}})
}
)


const login=()=>{}

module.exports={
    getAllUsers,
    register,
    login
}