import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  email:String,
  name:String,
  password:String
})

const Student = mongoose.model("students",studentSchema);
export default Student;