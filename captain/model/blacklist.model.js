import mongoose from "mongoose";

const blackListModel = mongoose.Schema(
  {
    token: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const BLACKLIST = mongoose.model('BLACKLIST', blackListModel)

export default BLACKLIST