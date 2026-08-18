import { config } from 'dotenv'
import Connection from './DB/DBconnection.js'
import express from 'express'
import userController from './modules/users/user.controller.js'
import taskController from './modules/tasks/task.controller.js'
import errorHandler from './middleware/errorHandler.middleware.js'
const bootStrap = () => {
   
    const app = express()
    config()
    Connection()
    app.use(express.json())
    const PORT = process.env.PORT

    app.use('/users',userController )
    app.use('/tasks',taskController )
   
    app.use(errorHandler);
   
    return app.listen(PORT, () => { console.log(`Server is running on port : ${PORT}`) })


}

export default bootStrap