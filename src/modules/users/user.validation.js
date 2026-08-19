import { generalUsersFields } from "../../middleware/validation.middleware.js";

export const createUserValidation = [
    generalUsersFields.name,
    generalUsersFields.email,
    generalUsersFields.password,
    generalUsersFields.role,
   
]
export const updateUserValidation = [
    generalUsersFields.name.optional(),
    generalUsersFields.email.optional(),
    generalUsersFields.password.optional(),
    generalUsersFields.role.optional(),
   
]
