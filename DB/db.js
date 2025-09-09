const mongoose = require('mongoose');

const connectDB = async (req,res) => {
    try{
        await mongoose.connect(process.env.MongoURL);
        console.log('Successfully connected to the Database...!');
    }catch(err){
        console.log(err.message);
    }
};

module.exports=connectDB;