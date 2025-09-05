const express= require ('express');
const app  = express();
const coursesRouter=require('./routes/courses.route')

//var morgan = require('morgan');
//app.use(morgan('dev'))

app.use(express.json())
app.use('/api/courses',coursesRouter)



app.listen('5001',()=>{
    console.log('Listening on port 5001');
})