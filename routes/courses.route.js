const express = require('express');

const CoursesController=require('../controllers/courses.controller');
const {body}=require('express-validator');

const { validationSchema } = require('../middleWares/validationSchema');
const router=express.Router();

router.route('/').
get(CoursesController.getAlltCourses)
.post(validationSchema()
,CoursesController.addCourse)

router.route('/:courseId').
get(CoursesController.getCourse) 
.patch(CoursesController.editCourse )
.delete(CoursesController.deleteCourse)

module.exports= router;