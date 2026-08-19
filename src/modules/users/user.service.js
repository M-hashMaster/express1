import UserModel from "../../DB/models/user.model.js"

export const createUser = async (req, res,next) => {
    
        const { name, email, password, role } = req.body;
        const User = await UserModel.create({
            name,
            email,
            password,
            role
        })
        if (!User) {
        return next(new Error('fail to create user try again later'))  
        }
        return res.status(201).json(User)
    
}

export const getUserById = async (req, res,next) => {
  
    const userId = req.params.id;  
 
    const User = await UserModel.findById(userId)
    if (!User) {
     return next(new Error('Not found' , {cause:404}))
  }
    return  res.status(201).json(User)

  
  }
  
  
export const updateUser = async (req, res,next) => {
  
      const userId = req.params.id;
      const data = req.body;
  console.log(userId);
  
      const result = await UserModel.updateOne(
        {_id:userId },
        { $set: data }
      );
  
      if (result.matchedCount === 0) {
        return next(new Error('Not found' , {cause:404}))
      }
      return res.status(200).json({
        message: "User updated successfully"
      });
  
    
  };  
  
export  const deleteUser = async (req, res,next) => {
 
    const userId = req.params.id;
  
    const User = await UserModel.deleteOne({_id:userId});
  
    if (!User) {
      return next(new Error('User Not Found' , {cause:404}))
    }
  
    return res.status(200).json({ message: "User deleted successfully"});
 
   
  };
  

