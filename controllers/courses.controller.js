const {validationResult}=require('express-validator');
const Courses = require('../models/course.model.js')


const getAlltCourses= async(req,res)=>{
    const courses=await Courses.find();
    console.log(courses)
    res.json(courses);
}

const getCourse =async (req,res)=>{
    try{
        const course=await Courses.findById(req.params.courseId)
        if(!course){
         return res.status(404).json({msg:"Course not Found"})
        }
       return res.json(course);
    }
    catch(error){
        res.status(400).json({msg:"Course not Found"})
    }
     
}

const addCourse=async (req,res)=>{
    const error=validationResult(req);
    if(!error.isEmpty()){
       return res.status(400).json({errors : error.array()})
    }
    const newCourse = new Courses(req.body);
    await newCourse.save();
    res.json(newCourse)
    

}

const editCourse=async(req,res)=>{
    const courseId= req.params.courseId;
    try {
        const updatedCourse = await Courses.updateOne({_id:courseId}, { $set: { ...req.body } })
        return res.json(updatedCourse);
    }
    catch(error){
        return res.status(400).json({success:false,message:message.error});
    }
}

const deleteCourse=async(req,res)=>{
    const data = await Courses.deleteOne({_id:req.params.courseId});

    res.status(200).json({msg:data})
}
module.exports={
    getAlltCourses,
    getCourse,
    addCourse,
    editCourse,
    deleteCourse
}