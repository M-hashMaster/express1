import { model, Schema, Types } from "mongoose";


const taskSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
      maxlength: [26, "Title cannot exceed 26 characters"],
      unique:true
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [3, "Description must be at least 10 characters"],
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },

    status: {
      type: String,
      required: [true, "Status is required"],
      enum: {
        values: ["pending", "in-progress", "completed"],
        message: "Status must be pending, in-progress, or completed",
      },
      default: "pending",
    },

    priority: {
      type: Number,
      required: [true, "Priority is required"],
      min: [1, "Priority must be at least 1"],
      max: [10, "Priority cannot exceed 10"],

    },

    dueDate: {
      type: Date,
      required: [true, "Due date is required"]
    },

    assignedTo: {
      type: Types.ObjectId,
      required: [true, "Assigned user is required"],
      ref:'User'
    },

    collaborators: [{
      type: Types.ObjectId,
      ref:'User'
    }],
  },
  {
    timestamps: true,
  }
);

export default model("Task", taskSchema);