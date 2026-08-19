import { body, param, validationResult } from "express-validator";
import { Types } from "mongoose";
const roleEnum = {
    User: "user",
    Admin:'admin'
}

export const generalUsersFields = {
    name: body('name').isString()
        .notEmpty()
        .withMessage('name can not be empty')
        .trim()
        .isLength({ min: 3, max: 26 })
        .withMessage(" name must be between 3 and 26 characters")
        .matches(/^[a-zA-Z\u0621-\u064Aء-ئ][^#&<>\"~;$^%{}?]{1,20}$/)
        .withMessage("Invalid name"),
    email: body('email')
        .isEmail()
        .withMessage("Invalid email")
        .normalizeEmail(),
      
    password: body("password")
        .isString()
        .withMessage("Password must be a string")
        .matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/)
        .withMessage(
          "Password must contain at least 8 characters, one uppercase, one lowercase and one number"
        ),
    role:body('role').isIn(Object.values(roleEnum))
}


export const taskGeneralFields = {
    title: body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isString()
    .withMessage("Title must be a string")
    
    .isLength({ min: 3, max: 26 })
    .withMessage("Title must be between 3 and 26 characters"),

  description: body("description")
    .notEmpty()
    .withMessage("Description is required")
    .isString()
    .withMessage("Description must be a string")
    .trim()
    .isLength({ min: 3, max: 1000 })
    .withMessage("Description must be between 3 and 1000 characters"),

  status: body("status")
    .optional()
    .isIn(["pending", "in-progress", "completed"])
    .withMessage(
      "Status must be pending, in-progress, or completed"
    ),

  priority: body("priority")
    .notEmpty()
    .withMessage("Priority is required")
    .isInt({ min: 1, max: 10 })
    .withMessage("Priority must be an integer between 1 and 10"),

  dueDate: body("dueDate")
    .notEmpty()
    .withMessage("Due date is required")
    .isISO8601()
    .withMessage("Due date must be a valid date"),

  assignedTo: body("assignedTo")
    .notEmpty()
    .withMessage("Assigned user is required")
    .custom((value) => {
      console.log(value);
      
        if (!Types.ObjectId.isValid(value)) {
        throw new Error("Invalid assignedTo MongoDB ID");
      }

      return true;
    }),

  collaborators: body("collaborators")
    .optional()
    .isArray()
    .withMessage("Collaborators must be an array")
    .custom((value) => {
      if (!value.every((id) => Types.ObjectId.isValid(id))) {
        throw new Error("Invalid collaborator MongoDB ID");
      }

      return true;
    }),
};

export const validationID = {
  id: param("id")
    .notEmpty()
    .withMessage(" id is required")
    .custom((value) => {
      if (!Types.ObjectId.isValid(value)) {
        throw new Error("Invalid MongoDB ID");
      }

      return true;
    }),


};
export const validation = (req, res, next) => {
    // console.log(req);
    
    const error = validationResult(req)
    
    if (!error.isEmpty()) {
      
        return res.status(400).json({
           message: 'Validation Error',
           errors: error.array()
        })
    }
    next()
}