import { model, Schema } from "mongoose";

const taskSchema = new Schema({
    title: { type: String },
    description:{ type: String },
    status:{ type: String },
   priority:{ type: String },
     dueDate:{ type: Date }
})

export default model('task' , taskSchema)
