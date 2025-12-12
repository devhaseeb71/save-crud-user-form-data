const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect("mongodb://localhost:27017/crud33")
.then(() => console.log("DB Connected successfully"))
.catch(err => console.log(err));


const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password:String,
});

const User = mongoose.model("User", UserSchema);


app.post("/save", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ message: "Data saved successfully!" });
  } 
  catch (error) {
    res.json({ message: "Error saving data" });
  }
});

app.listen(9000, () => console.log("Server running on port 9000"));
