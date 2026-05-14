const usermodel = require("../models/user.models");
const tempuser = require("../models/tempuser.moddels");
const otpservice = require("./otp.service");
const hashedpassword = require("../utils/hashedpassword")


module.exports.createuser = async ({ username, email, password }) =>{
    if (!username || !email || !password) {
        throw new Error("All fields are required");
    }

    const existingUser = await usermodel.findOne({ email });
    if (existingUser) {
        throw new Error("User already exists");
    }

    const hashedpassword = await usermodel.generatehashedpassword(password);
    const user = await usermodel.create({ 
        username, 
        email, 
        password: hashedpassword,
        isVerified: false 
    });

    const otp = await user.generateOTP();

    await emailService.sendotp({ email: user.email, otp, subject: "Welcome - Verify your account" });

    return user;
}

module.exports.loginuser = async () =>{

}

module.exports.storeuser = async()=>{

}

module.exports.forgetpassword = async()=>{

}

