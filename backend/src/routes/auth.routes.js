const express=require('express');

const authController=require("../controllers/auth.controller")

const router= express.Router();





//user ki means parent ki API
router.post('/user/register',authController.registerUser)
router.post('/user/login',authController.loginUser)
router.get('/user/logout',authController.logoutUser)

//child  ki API
router.post('/child/register',authController.registerChild)
router.post('/child/login',authController.loginChild)
router.get('/child/logout',authController.logoutChild)




module.exports=router;

