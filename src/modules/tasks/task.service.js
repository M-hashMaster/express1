import TaskModel from "../../DB/models/task.model.js"

export const createTask = async (req, res) => {
    try {
        const { title, description, priority, status,dueDate } = req.body;
        const Task = await TaskModel.create({
            title,
            description,
          priority,
          status,
          dueDate 
        })
        if (!Task) {
            return res.status(400).json('fail to create Task try again later')
        }
        return res.status(201).json(Task)
    } catch (error) {
        return res.status(500).json({
            message: error.message
          });    
    }
}

export const getTaskById = async (req, res) => {
  try {
    const TaskId = req.params.id;  
 
    const Task = await TaskModel.findById(TaskId)
    if (!Task) {
     return res.status(404).json('Not found')
  }
    return  res.status(201).json(Task)

  } catch (error) {
    return res.status(500).json({
        message: error.message
      });
  }
  
  }

export const updateTask = async (req, res) => {
    try {
      const TaskId = req.params.id;
      const data = req.body;
  console.log(TaskId);
  
      const result = await TaskModel.updateOne(
        {_id:TaskId },
        { $set: data }
      );
  
      if (result.matchedCount === 0) {
        return res.status(404).json({
          message: "Task not found"
        });
      }
      return res.status(200).json({
        message: "Task updated successfully"
      });
  
    } catch (error) {
      return res.status(500).json({
        message: error.message
      });
    }
  };  
  
export  const deleteTask = async (req, res) => {
 
 try {
    const TaskId = req.params.id;
  
    const Task = await TaskModel.deleteOne({_id:TaskId});
  
    if (!Task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }
  
    return res.status(200).json({ message: "Task deleted successfully"});
 } catch (error) {
    return res.status(500).json({
        message: error.message
      });
 }
   
  };
  

