import mongoose from "mongoose";

const compSchema = new mongoose.Schema({
    cname: String,
    founded: Number
});

const Comp = mongoose.model("Comp", compSchema);

export default Comp;