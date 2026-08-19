import TaskModel from "../../DB/models/task.model.js"

export const createTask = async (req, res, next) => {
   
        const { title, description, priority, status,dueDate , assignedTo,collaborators } = req.body;
        const Task = await TaskModel.create({
            title,
            description,
          priority,
          status,
          dueDate,
          assignedTo,
          collaborators
        })
        if (!Task) {
            return next(new Error('fail to create Task try again later' ))
        }
        return res.status(201).json(Task)
    }


export const getTaskById = async (req, res, next) => {

    const TaskId = req.params.id;  
 
    const Task = await TaskModel.findById(TaskId)
    if (!Task) {
     return next(new Error('Not found',{cause:404}))
  }
    return  res.status(201).json(Task)

  
  
  }

export const updateTask = async (req, res, next) => {
    
      const TaskId = req.params.id;
      const data = req.body;
  console.log(TaskId);
  
      const result = await TaskModel.updateOne(
        {_id:TaskId },
        { $set: data }
      );
  
      if (result.matchedCount === 0) {
        return next(new Error('Task Not found',{cause:404}))
      }
      return res.status(200).json({
        message: "Task updated successfully"
      });
  
    
  };  
  
export  const deleteTask = async (req, res, next) => {
 
    const TaskId = req.params.id;
  
    const Task = await TaskModel.deleteOne({_id:TaskId});
  
    if (!Task) {
      return next(new Error('Task Not found',{cause:404}))
    }
  
    return res.status(200).json({ message: "Task deleted successfully"});
   
  };
  

