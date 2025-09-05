 
let {courses}=require('../data/courses'); 
const {validationResult}=require('express-validator');

const getAlltCourses=(req,res)=>{
    res.json(courses)
}
const getCourse =(req,res)=>{
    const courseId = req.params.id;
    const course= courses.find((course)=>course.id==courseId);
    if(!course){
        res.status(404).json({msg:"Course not Found"})
    }
    res.json(course);
}

const addCourse=(req,res)=>{
    const error=validationResult(req);
    if(!error.isEmpty()){
       return res.status(400).json({errors : error.array()})
    }
    courses.push({id: courses.length+1 , ...req.body})
    res.json(courses);
}

const editCourse=(req,res)=>{

    const courseId= +req.params.courseId;
    let course=courses.find((course)=> course.id===courseId);
    if(!courseId){
        return res.status(400).json({msg:'Not Found'})
    }
    course={...course,...req.body};
    res.status(200).json(course);

}

const deleteCourse=(req,res)=>{
    const courseId = + req.params.courseId;
    courses= courses.filter((course)=>course.id!==courseId)

    res.status(200).json({msg:"Success"})
}
module.exports={
    getAlltCourses,
    getCourse,
    addCourse,
    editCourse,
    deleteCourse
}