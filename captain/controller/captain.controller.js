import dotenv from "dotenv";
import CAPTAINDB from "../model/captain.model.js";
import BLACKLIST from "../model/blacklist.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

dotenv.config();

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const isCaptain = await CAPTAINDB.findOne({ email });

    if (isCaptain) {
      throw new Error(`captain with mail id ${email} is already present`);
    }

    const hash = await bcrypt.hash(password, 10);

    const captain = await new CAPTAINDB({ name, email, password: hash });

    await captain.save();

    const captainResponse = captain.toObject();

    delete captainResponse.password;

    const payload = { id: captain._id, role: "captain" };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token, { httpOnly: true });

    res.status(201).send({ status: "success", captainResponse, token });
  } catch (error) {
    res.status(400).send({ status: "error", message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const captain = await CAPTAINDB.findOne({ email });

    if (!captain) {
      throw new Error(`User not found!! please register your account`);
    }

    const validation = await bcrypt.compare(password, captain.password);

    if (!validation) {
      throw new Error(`Invalid password`);
    }

    const captainResponse = captain.toObject();

    delete captainResponse.password;

    const payload = { id: captain._id, role: "captain" };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token, { httpOnly: true });

    res.status(200).send({ status: "success", captainResponse, token });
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
        res.status(200).send({status:"success",data:req.captain})
    } catch (error) {
        res.status(500).send({status: "error", message: error.message})
    }
}

export const toggleAvailability = async(req,res) =>{
  try {
    const captain = await CAPTAINDB.findById(req.params.id)
    captain.isAvailable = !captain.isAvailable
    await captain.save()
    res.status(200).send({status:"success", message:"Avialability has been updated"})
  } catch (error) {
    res.status(500).send({status:"error",message: error.message})
  }
}