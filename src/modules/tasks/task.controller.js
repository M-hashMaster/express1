import { Router } from 'express'
import { createTask, getTaskById, updateTask, deleteTask } from './task.service.js'
import { createTaskValidation, updateTaskValidation } from './task.validations.js'
import { validation, validationID } from '../../middleware/validation.middleware.js'
const router = Router()

router.post('/',createTaskValidation,validation, createTask)
router.get('/:id',validationID.id , validation, getTaskById)

router.put("/:id",validationID.id,updateTaskValidation,validation, updateTask);

router.delete("/:id",validationID.id , validation,deleteTask);

export default router