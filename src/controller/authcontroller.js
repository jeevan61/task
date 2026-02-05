const User = require("../models/usermodel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10); 

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: "User registered successfully",
      userId: user._id
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const accessToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    const refreshToken = jwt.sign(
      {userId: user._id},
      process.env.JWT_SECRET,
      {expiresIn : process.env.JWT_REFRESH_EXPIRES_IN}
    )
    res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false, 
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  res.json({ accessToken,refreshToken });

 
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

    const refreshAccessToken = (req,res) => {
      try{
        const { refreshToken } = req.body;
        if(!refreshToken){
          return res.status(400).json({message : "Refresh token is required"});
        }
        jwt.verify(refreshToken,process.env.JWT_REFRESH_SECRET,(err,decoded) => {
          if(err) return res.status(401).json({message : "Invalid refresh token"});
        

        const newAccessToken = jwt.sign(
          {userId : decoded.userId},
          process.env.JWT_SECRET,
          {expiresIn:process.env.JWT_EXPIRES_IN}
        );
        res.status(200).json({accessToken: newAccessToken});
      });
      }catch(err){
        res.status(500).json({message : err.message});
      }
    };
    
    const logout = (req,res) => {
      res.clearCookie("refreshToken",{
        httpOnly : true,
        sameSite : "strict"
      });
      res.json({message : "Logout successful"});
    }




module.exports = { signup, login, refreshAccessToken,logout };
