const express= require ('express');
const app  = express();
const dotenv =require('dotenv');
dotenv.config();
const coursesRouter=require('./routes/courses.route.js')
const mongoose=require('mongoose');
//var morgan = require('morgan');
//app.use(morgan('dev'))

app.use(express.json())
app.use('/api/courses',coursesRouter)
mongoose.connect(process.env.MONGODB_URL).then(() => {
    console.log("Mongoose server Connected")
})



app.listen('5001',()=>{
    console.log('Listening on port 5001');
})