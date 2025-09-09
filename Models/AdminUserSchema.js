const mongoose = require('mongoose');

const adminUserModel = new mongoose.Schema({
    name : String,
    email : String,
    password : String,
    role : {type : String, default : 'admin'}
});

const AdminUserSchema = mongoose.model("adminUserModel",adminUserModel);

module.exports=AdminUserSchema;