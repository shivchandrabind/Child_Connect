const userModel = require("../models/user.model")
const bcrypt =require('bcryptjs');
const jwt=require('jsonwebtoken');

const childModel=require("../models/child.model");
const child = require("../models/child.model");



//yeh  userRegister Ki API hai

async  function registerUser(req,res){

    const {fullName,email,password}=req.body;

    const  isUserAlreadyExists = await userModel.findOne({

        email
    })

    

    //check karega ki kahi same email se kahi pehle se user exist toh nhi kerta

    if(isUserAlreadyExists){
         return res.status(400).json({
            message:"User already Exists"
         })
    }


    //password sequre karenge

    const hashedPassword = await bcrypt.hash(password,10);

    const user = await  userModel.create({

        fullName,
        email,
        password:hashedPassword
    })



const token =jwt.sign({
     
     id:user._id,role: "user"
     }, process.env.JWT_SECRET) //YAHA PER HUM JWT KEY KO DIRECT NALIKH KER HUM EVN FILE SE ACCES KER RAHE HAI 
     res.cookie("token",token)
       
res.status(201).json({
    message:"user register successfully",
    user:{

        _id:user._id,
        email:user.email,
        fullName:user.fullName
    }
})


}



//userlogin ki API hai yeh

async function loginUser(req,res){


    const{email,password}=req.body;

        //check karenge ki  is email se koi user exist karta hai ki nhi pehle se hi 

    const user =await userModel.findOne({

        email
    })

    if(!user){
        res.status(400).json({
            message:"Invalid email or Password"
        })
    }



    //or agar user exist karta hia toh password valid hai ki nhi check karenge hum

  const isPasswordValid =await bcrypt.compare(password,user.password);

  if(!isPasswordValid){
    return res.status(400).json({
        message:"Invalid email or password"
    })
  }

 const token =jwt.sign({
     
     id:user._id,role: "user"
     },process.env.JWT_SECRET)  //YAHA PER HUM JWT KEY KO DIRECT NALIKH KER HUM EVN FILE SE ACCES KER RAHE HAI 
     res.cookie("token",token)
       
res.status(201).json({
    message:"user Logged in  successfully",
    user:{

        _id:user._id,
        email:user.email,
        fullName:user.fullName
    }
})
}

// console.log(user.status);



//userlogout ki API

 function logoutUser(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"user logged out successfully"
    });

}



//child ka API for register


async  function registerChild(req,res){

    const {childName,email,password}=req.body;

    const  isChildAlreadyExists = await childModel.findOne({

        email
    })

    //check karega ki kahi same email se kahi pehle se user exist toh nhi kerta

    if(isChildAlreadyExists){
         return res.status(400).json({
            message:"child  account already Exists"
         })
    }


    //password sequre karenge

    const hashedPassword = await bcrypt.hash(password,10);

    const child = await  childModel.create({

        childName,
        email,
        password:hashedPassword
    })

const token =jwt.sign({
     
     id:child._id,role:"child"
     }, process.env.JWT_SECRET) //YAHA PER HUM JWT KEY KO DIRECT NALIKH KER HUM EVN FILE SE ACCES KER RAHE HAI 
     res.cookie("token",token)
       
res.status(201).json({
    message:"Child register successfully",
    user:{

        _id:child._id,
        email:child.email,
        fullName:child.fullName
    }
})

}



//child ka API for Login




async function loginChild(req, res) {
  const { email, password } = req.body;

  // ✅ child find karo
  const child = await childModel.findOne({ email });

  // ❗ FIX 1: yahan RETURN zaroori hai
  if (!child) {
    return res.status(400).json({
      message: "Invalid email or password"
    });
  }

  // ✅ password check
  const isPasswordValid = await bcrypt.compare(password, child.password);

  // ❗ FIX 2: yahan bhi RETURN zaroori hai
  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Invalid email or password"
    });
  }

  // ✅ JWT token
  const token = jwt.sign(
    { id: child._id, role: "child" },
    process.env.JWT_SECRET
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "Child logged in successfully",
    user: {
      _id: child._id,
      email: child.email,
      childName: child.childName
    }
  });
}










//childlogout ki API

 function logoutChild(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"child logged out successfully"
    });

}





// ab ek file hum ek se jyada controller ko access kerne ke liye in sab ko hum ek object me daal denge
module.exports ={
    registerUser,
    loginUser,
    logoutUser,
    registerChild,
    loginChild,
    logoutChild
}

//yaha se export karne ke baad hum ise auth.routes wale folder me access karenge routes ke roop me
    