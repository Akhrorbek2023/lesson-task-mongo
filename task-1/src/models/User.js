import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'fullName majburiy'],
      minlength: [3, 'fullName kamida 3 ta belgidan iborat bolishi kerak'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'email majburiy'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'email format notogri']
    },
    age: {
      type: Number,
      min: [6, 'age kamida 6 bolishi kerak']
    },
    role: {
      type: String,
      default: 'student',
      trim: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    versionKey: false
  }
);

const User = mongoose.model('User', userSchema);

export default User;
