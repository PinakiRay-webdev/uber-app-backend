import dotenv from "dotenv";
import USERDB from "../model/user.model.js";
import BLACKLIST from "../model/blacklist.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

dotenv.config();

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const isUser = await USERDB.findOne({ email });

    if (isUser) {
      throw new Error(`user with mail id ${email} is already present`);
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await new USERDB({ name, email, password: hash });

    await user.save();

    const userResponse = user.toObject();

    delete userResponse.password;

    const payload = { id: user._id, role: "user" };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token, { httpOnly: true });

    res.status(201).send({ status: "success", userResponse, token });
  } catch (error) {
    res.status(400).send({ status: "error", message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await USERDB.findOne({ email });

    if (!user) {
      throw new Error(`User not found!! please register your account`);
    }

    const validation = await bcrypt.compare(password, user.password);

    if (!validation) {
      throw new Error(`Invalid password`);
    }

    const userResponse = user.toObject();

    delete userResponse.password;

    const payload = { id: user._id, role: "user" };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token, { httpOnly: true });

    res.status(200).send({ status: "success", userResponse, token }); 
  } catch (error) {
    res.status(404).send({ status: "error", message: error.message });
  }
};

export const logout = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      throw new Error(`User is already logged out`);
    }

    await BLACKLIST.create({ token });

    res.clearCookie("token");
    res
      .status(200)
      .send({ status: "success", message: "successfully logged out" });
  } catch (error) {
    res.status(400).send({ status: "error", message: error.message });
  }
};

export const viewProfile = async (req,res) =>{
    try {
        res.status(200).send({status:"success",data:req.user})
    } catch (error) {
        res.status(500).send({status: "error", message: error.message})
    }
}