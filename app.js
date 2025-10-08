const express= require ('express');
const app  = express();
const dotenv =require('dotenv');
dotenv.config();
const coursesRouter=require('./routes/courses.route.js')
const usersRouter=require('./routes/users.route.js') 
const mongoose=require('mongoose');
const httpServerText = require('./utils/httpServerText.js');
//var morgan = require('morgan');
//app.use(morgan('dev'))

mongoose.connect(process.env.MONGODB_URL).then(() => {
    console.log("Mongoose server Connected")
})


app.use(express.json())

//api courses
app.use('/api/courses',coursesRouter)
app.use('/api/users',usersRouter)



//global error handler
app.use((error,req,res,next)=>{
    console.log(error.statusText);
    res.status(error.statusCode || 500).json({status:error.statusText || httpServerText.ERROR,message:error.message,Code:error.statusCode||500,data:null});
})

// global middelware for not foound router
app.use((req,res)=>{
    res.status(404).json({
        status : httpServerText.ERROR,
        message:"This route is not available"
    });
})

app.listen(process.env.PORT || 5002,()=>{
    console.log('Listening on port 5001');
})