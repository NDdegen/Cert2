import express from "express";
import Comp from "./comp-model.js"
import Emp from "./emp-model.js"

const router = express.Router();

router.get("/", async (req, res) => {
    res.send("Företag & deras anställda")
})

router.get("/companies", async (req, res) => {
    const companies = await Comp.find();
    res.json(companies);
})

router.get("/companies/:id", async (req, res) => {
    const {id} = req.params;
    const company = await Comp.findById(id);
    res.json(company);
})

router.post("/companies", async (req, res) => {
    const {cname, founded} = req.body;
    const company = new Comp ({cname, founded});
    await company.save();
    res.json(company);
})

router.put("/companies/:id", async (req, res) => {
    const {cname, founded} = req.body;
    const {id} = req.params;
    const company = await Comp.findByIdAndUpdate(id, {cname, founded});
    res.json(company);
})

router.delete("/companies/:id", async (req, res) => {
    const {id} = req.params;
    await Emp.deleteMany({ companyId: id });
    await Comp.findByIdAndDelete(id);
    res.send("Company and its employees deleted");
})

export default router;