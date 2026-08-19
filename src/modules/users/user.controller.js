import { Router } from 'express'
import { createUser, getUserById, updateUser, deleteUser } from './user.service.js'
import { validation, validationID } from '../../middleware/validation.middleware.js'
import { createUserValidation, updateUserValidation } from './user.validation.js'
const router = Router()

router.post('/',createUserValidation,validation, createUser)
router.get('/:id', validationID.id,validation, getUserById)

router.put("/:id",validationID.id,updateUserValidation, validation,updateUser);

router.delete("/:id",validationID.id, validation,deleteUser);

export default router