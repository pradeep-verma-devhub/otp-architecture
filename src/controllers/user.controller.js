const userservice = require("../services/user.service");
const otpservice = require("../services/otp.service");

const create = async () =>{z
       try {
        const { username, email, password } = req.body;
        const result = await userService.createuser({ username, email, password });
        res.status(201).json({ 
            message: "User registered successfully. Please check your email for the OTP.", 
            user: { username: result.username, email: result.email }
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

const verifyuser = async()=>{
     try {
        const { email, otp } = req.body;
        const result = await otpservice.verifotp    ({ email, otp });
        res.status(200).json({ 
            message: "Email verified successfully. You can now log in.",
            user: { username: result.username, email: result.email }
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

const login = async() =>{
     try {
        const { email, password } = req.body;
        const { user, token } = await userService.loginuser({ email, password });
        res.status(200).json({ 
            message: "Login successful", 
            token, 
            user: { id: user._id, username: user.username, email: user.email } 
        });
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
}

const forgetpassword = async()=>{
    try {
        const { email } = req.body;
        const result = await userService.forgetpassword({ email });
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

const resendotp = async()=>{
     try {
        const { email } = req.body;
        const result = await otpservice.reendotp({ email });
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}


module.exports = { create , login }