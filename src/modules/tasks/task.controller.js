import { Router } from 'express'
import { createTask, getTaskById, updateTask, deleteTask } from './task.service.js'
const router = Router()

router.post('/', createTask)
router.get('/:id', getTaskById)

router.put("/:id", updateTask);

router.delete("/:id", deleteTask);

export default router