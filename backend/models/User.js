const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      minLength:3,
      maxLength:20,
      required:true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password:{
      required:true,
      type:String,
      minLength:8,
    },
    role: {
      type: String,
      enum: ["citizen", "officer", "official"],
    },
    department: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
