import { taskGeneralFields } from "../../middleware/validation.middleware.js";

export const createTaskValidation = [
    taskGeneralFields.title,
    taskGeneralFields.description,
    taskGeneralFields.status,
    taskGeneralFields.priority,
    taskGeneralFields.dueDate,
    taskGeneralFields.assignedTo,
    taskGeneralFields.collaborators
]


export const updateTaskValidation = [
    taskGeneralFields.title.optional(),
    taskGeneralFields.description.optional(),
    taskGeneralFields.status.optional(),
    taskGeneralFields.priority.optional(),
    taskGeneralFields.dueDate.optional(),
    taskGeneralFields.assignedTo.optional(),
    taskGeneralFields.collaborators.optional()
]
