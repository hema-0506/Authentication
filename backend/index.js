import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import Student from './models/Student.js'

const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect('mongodb://localhost:27017/Student')

app.post('/register', (req,res)=>{
  Student.create(req.body)
  .then(students=> res.json(students))
  .catch(err => res.json(err))
})
app.post('/login',(req,res)=>{
  const {email, password} = req.body;
  Student.findOne({email:email})
  .then(user => {
    if(user){
      if(user.password == password){
        res.json("success")
      }
      else{
        res.json("Password is incorrect")
      }
    }
    else{
      res.json("No record exists")
    }
  })
})
app.listen(5001,() => {
  console.log("Server running on port 5173")
})
