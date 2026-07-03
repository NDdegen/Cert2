

import express from "express";
import cors from "cors";

import compRoutes from "./comp-routes.js";
import empRoutes from "./emp-routes.js";
import mongoose from "mongoose";

const app = express();

app.use(cors());
app.use(express.json());
app.use(compRoutes);
app.use(empRoutes);

async function main(){
    await mongoose.connect("mongodb://localhost:27017/cert2")

    app.listen(8844, () => {
        console.log("http://localhost:8844/")
    })
}

main();



/*
const express = require ("express");
const cors = require ("cors");
const mongoose = require ("mongoose");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect ("mongodb://localhost:27017/cert2");

const Emp = mongoose.model("Emp",{
    ename : String,
    age : Number,
    salary: Number,
    companyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comp"
    }
});

const Comp = mongoose.model("Comp", {
    cname : String,
    founded: Number
});

app.get("/", async (req, res) => {
    res.send("Företag & deras anställda")
})

app.get("/companies", async (req, res) => {
    const companies = await Comp.find();
    res.json(companies); 
});

app.get("/companies/:id", async (req, res) => {
    const {id} = req.params;
    const company = await Comp.findById(id);
    res.json(company);
})

app.get("/companies/:id/employees", async (req, res) => {
    const employees = await Emp.find({companyId: req.params.id});
    res.json(employees);
})

app.get("/employees", async (req, res) => {
    const employees = await Emp.find();
    res.json(employees);
});

app.get("/employees/:id", async (req, res) => {
    const {id} = req.params;
    const employee = await Emp.findById(id);
    res.json(employee);
})

app.post("/companies", async (req, res) => {
    const {cname, founded} = req.body;
    const company = new Comp ({cname, founded});
    await company.save();
    res.json(company);
})

app.post("/employees", async (req, res) => {
    const {ename, age, companyId, salary} = req.body;
    const employee = new Emp ({ename, age, companyId, salary});
    await employee.save();
    res.json(employee)
})

app.put("/companies/:id", async (req, res) => {
    const {cname, founded} = req.body;
    const {id} = req.params;
    const company = await Comp.findByIdAndUpdate(id, {cname, founded});
    res.json(company)
})

app.put("/employees/:id", async (req, res) => {
    const {ename, age, companyId, salary} = req.body;
    const {id} = req.params;
    const employee = await Emp.findByIdAndUpdate(id, {ename, age, companyId, salary});
    res.json(employee);
})

app.delete("/companies/:id", async (req, res) => {
    const {id} = req.params;
    await Comp.findByIdAndDelete(id);
    res.send("Company deleted");
})

app.delete("/employees/:id", async (req, res) => {
    const {id} = req.params;
    await Emp.findByIdAndDelete(id);
    res.send("Employee deleted");
})

app.listen(8844, () => {
    console.log("http://localhost:8844/");
})

*/

