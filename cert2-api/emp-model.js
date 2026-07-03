import mongoose from "mongoose";

const empSchema = new mongoose.Schema({
    ename: String,
    age: Number,
    salary: Number,
    companyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Comp"
        }
});

const Emp = mongoose.model("Emp", empSchema);

export default Emp;
