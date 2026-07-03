import express from "express";
import Emp from "./emp-model.js";

const router = express.Router();

router.get("/employees", async (req, res) => {
    const employees = await Emp.find();
    res.json(employees);
})

router.get("/companies/:id/employees", async (req, res) => {
    const employee = await Emp.find({companyId: req.params.id});
    res.json(employee)
})

router.get("/employees/:id", async (req, res) => {
    const {id} = req.params;
    const employee = await Emp.findById(id);
    res.json(employee);
})

router.post("/employees", async (req, res) => {
    const {ename, age, salary, companyId} = req.body;
    const employee = new Emp ({ename, age, salary, companyId});
    await employee.save();
    res.json(employee);
})

router.put("/employees/:id", async (req, res) => {
    const {ename, age, salary, companyId} = req.body;
    const {id} = req.params;
    const employee = await Emp.findByIdAndUpdate(id, {ename, age, salary, companyId});
    res.json(employee);
})

router.delete("/employees/:id", async (req, res) => {
    const {id} = req.params;
    await Emp.findByIdAndDelete(id);
    res.send("Employee deleted")
})

export default router;