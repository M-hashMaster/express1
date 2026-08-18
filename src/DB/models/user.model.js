import { model, Schema } from "mongoose";

const userSchema = new Schema({
    name: { type: String },
    email:{ type: String },
    password:{ type: String },
    role:{ type: String },
})

export default model('User' , userSchema)
