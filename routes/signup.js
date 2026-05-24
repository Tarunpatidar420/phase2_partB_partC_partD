const ex=require("express")
const router=ex.Router()
const login=require("../models/login.js")
const passport = require("passport")
const wrapAsysc = require("../utils/wrapAsysc")

router.get("/signup",(req,res)=>{
    res.render("signup/signup.ejs")
    
})

router.post("/signup",wrapAsysc( async(req,res)=>{
 try{
     let{username,email,password}=req.body;
  const newUser=new login({email,username})
  let registerUser= await login.register(newUser,password)
     req.flash("success","signup successfully")
     res.redirect("/listen")
 }
 catch(e){
    req.flash("error", e.message)
    res.redirect("/signup")
 } 
}))
//login
router.get("/login",(req,res)=>{
    res.render("signup/login.ejs")
})
//login
router.post("/login",
passport.authenticate("local",{failureRedirect:"/login",failureFlash:true}),
wrapAsysc(async(req,res)=>{
      req.flash("success","flash is login success")
      res.redirect("/listen")
}))


module.exports=router