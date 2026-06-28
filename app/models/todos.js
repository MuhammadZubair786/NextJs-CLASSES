import mongoose from "mongoose";

let todoModel = new mongoose.Schema({
    title: {
        type: String, required: true
    },
    description: {
        type: String, required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId, 
        required: true,
        ref:"User"
    }
})

export default mongoose.models.Todo || mongoose.model("Todo", todoModel)


