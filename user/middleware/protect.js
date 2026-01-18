import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import USERDB from "../model/user.model.js";
import BLACKLIST from "../model/blacklist.model.js";

dotenv.config();

const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token || req.headers.authorization.split(" ")[1];

    if (!token) {
      throw new Error(`Unauthorized`);
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    const user = await USERDB.findById(decode.id).select("-password");

    if (!user) {
      throw new Error(`Unauthorized`);
    }

    const isBlackList = await BLACKLIST.findOne({ token });

    if (isBlackList) {
      throw new Error(`Unauthorized`);
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).send({status: "error", message: error.message})
  }
};

export default protect
