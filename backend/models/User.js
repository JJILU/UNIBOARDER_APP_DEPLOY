import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    minlength: 4
  },
  profileImage: {
    type: String
  }
});


const User = mongoose.model("User",userSchema);

export default User;