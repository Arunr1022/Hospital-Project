    const mongoose = require('mongoose');
    const jwt = require('jsonwebtoken');
    const bcrypt = require('bcryptjs');
    const AdminUserModel = require('../Models/AdminUserSchema');

    const adminRegister = async(req,res) => {
        try{
            const {name,email,password,role} = req.body;

            const adminUserexist = await AdminUserModel.findOne({email});
            if(adminUserexist){
            return res.status(400).json({message : 'Already Regsitered, Try to login with admin credentials'})
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password,salt);

            const newAdminUser = new AdminUserModel({name,email,password:hashedPassword});
            const saveAdminUser = await newAdminUser.save();
            res.status(200).json({message : "Registered Successfully...!"});
        }catch(err){
            res.status(500).json({message : err.message});
        }
    };

    const adminLogin = async(req,res) => {
        try{
            const {email,password} = req.body;

            const Users = await AdminUserModel.findOne({email});
            if(!Users){
            return res.status(400).json({message : "Email ID not found, type the existing email ID"});
            }

            const passwordIsMatch = await bcrypt.compare(password,Users.password);
            if(!passwordIsMatch){
                return res.status(400).json({message : "You have entered invalid credentials, please try with correct email and password"});
            }

            const token = jwt.sign({id:Users.id, email:Users.email, role:Users.role}, process.env.JWT_SECRET,{expiresIn : "1h"});
            res.status(200).json({message : "Login Successfully", token, Users : {id:Users.id, email:Users.email, role:Users.role}});
        }catch(err){
            res.status(500).json({message : err.message});
        }

    };

    const getProfile = async(req,res) => {
        try{
            const Users = await AdminUserModel.findById(req.Users.id)
            res.status(200).json({message : "Profile Fetched", Users:Users});
        }catch(err){
            res.status(500).json({message : err.message});
        }
    };


    module.exports={adminRegister,adminLogin,getProfile};