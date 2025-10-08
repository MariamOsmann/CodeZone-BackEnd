const {validationResult}= require('express-validator');
const Courses = require('../models/course.model.js')
const httpServerText = require ('../utils/httpServerText.js');
const asyncWrapper = require('../middleWares/asyncWrapper.js');
const appError = require('../utils/appError.js');

  
const getAllCourses= async(req,res)=>{
    //Pagination
    const query = req.query;
    const limit = query.limit || 10 ;
    const page = query.page || 1;
    const skip = (page - 1) * limit;
    
    const courses=await Courses.find({},{"__v":false}).limit(limit).skip(skip);
    console.log(courses)
    res.json({status: httpServerText.SUCCESS ,data:{courses}});
}

const getCourse = asyncWrapper(
    async (req,res,next)=>{
        const course= await Courses.findById(req.params.courseId)
        if(!course){
            const error=appError.create('not found course',404,httpServerText.FAIL);
            return next(error);
        }
       return res.json({status: httpServerText.SUCCESS,data:{course}});    
})

const addCourse= asyncWrapper(async(req,res,next)=>{
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        const error=appError.create(errors.array(),404,httpServerText.FAIL);
        return next(error)
    }
    const newCourse = new Courses(req.body);
    await newCourse.save();
    res.json({status: httpServerText.SUCCESS , data:{newCourse}})    

})

const editCourse=asyncWrapper(async(req,res)=>{
    const courseId= req.params.courseId;
        const updatedCourse = await Courses.updateOne({_id:courseId}, { $set: { ...req.body } })
        return res.status(200).json({status:httpServerText.SUCCESS,data:{updatedCourse}});
    
})

const deleteCourse=asyncWrapper(async(req,res)=>{
    const result = await Courses.deleteOne({ _id: req.params.courseId });
    if (result.deletedCount === 0) {
      const error = appError.create("Course not found", 404, httpServerText.FAIL);
      return next(error);
    }
    
})

module.exports={
    getAllCourses,
    getCourse,
    addCourse,
    editCourse,
    deleteCourse
}