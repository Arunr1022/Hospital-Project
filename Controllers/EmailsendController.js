const { text } = require('express');
const nodemailer = require('nodemailer');
require('dotenv').config();

const sendThankYouEmail = async(email,name, bloodgroup) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth:{
            user : process.env.EMAIL_USER,
            pass : process.env.EMAIL_PASS,
        },
    });

    const mailOptions = {
        from : process.env.EMAIL_USER,
        to: email,
        subject: "Thank You for Registering as Donor!",
        text: `Dear ${name}, \n\nThank you for registering as a blood donor.
        \nYour Blood group is ${bloodgroup}.
        \nWe truly appreciate your willingness to help others.
        \nWith gratitude,\nMedivista Hospital`,
    };

    await transporter.sendMail(mailOptions);
};


const sendEmail = async(req,res) => {
    try{
        await sendThankYouEmail(req.body.email, req.body.name, req.body.bloodgroup);
        res.json({message : "Donor added and email sent!"});
    }catch(err){
        res.json(err.message);
    }
};

module.exports={sendEmail};