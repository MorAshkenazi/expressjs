const express = require("express");
const joi = require("joi");
const Employee = require("../models/Employee");
const router = express.Router();

const checkEmployeeBody = joi.object({
  name: joi.string().required().min(2),
  email: joi.string().required().email().min(6),
  department: joi.string().min(2),
});

// add new employee
router.post("/", async (req, res) => {
  try {
    // 1. joi validation - check the body
    const { error } = checkEmployeeBody.validate(req.body);
    if (error) return res.status(400).send("Wrong body details");

    // 2. check for existing employee
    let employee = await Employee.findOne({ email: req.body.email });
    if (employee) return res.status(400).send("Employee already exists");

    // 3. create new employee in db
    employee = new Employee(req.body);
    await employee.save();

    // 4. return the new employee to client
    res.status(201).send(employee);
  } catch (error) {
    console.log(error);
  }
});

// get all employees
router.get("/", async (req, res) => {
  try {
    let employees = await Employee.find();
    res.status(200).send(employees);
  } catch (error) {
    console.log(error);
  }
});

// get employee by email
router.get("/:email", async (req, res) => {
  try {
    let employee = await Employee.findOne({ email: req.params.email });
    if (!employee) return res.status(404).send("No such employee");
    res.status(200).send(employee);
  } catch (error) {
    console.log(error);
  }
});

// update employee by email
router.put("/:email", async (req, res) => {
  try {
    // 1. joi validation - check the body
    const { error } = checkEmployeeBody.validate(req.body);
    if (error) return res.status(400).send("Wrong body details");

    // 2. find & update
    let employee = await Employee.findOneAndUpdate(
      { email: req.params.email },
      req.body,
      { new: true }
    );
    if (!employee) return res.status(404).send("No such employee");

    // 3. return new employee to client
    res.status(200).send(employee);
  } catch (error) {
    console.log(error);
  }
});

// delete employee by email
router.delete("/:email", async (req, res) => {
  try {
    let employee = await Employee.findOneAndDelete({ email: req.params.email });
    if (!employee) return res.status(404).send("No such employee");
    res.status(200).send("Employee deleted successfully!");
  } catch (error) {
    console.log(error);
  }
});

module.exports = router;
