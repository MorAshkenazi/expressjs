// model = collection + schema
const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
  },
  email: {
    type: String,
    required: true,
    minlength: 6,
    unique: true,
  },
  department: {
    type: String,
    minlength: 2,
  },
});

const Employee = mongoose.model("employees", employeeSchema);
module.exports = Employee;
