import UserModel from "../../DB/models/user.model.js"

export const createUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const User = await UserModel.create({
            name,
            email,
            password,
            role
        })
        if (!User) {
            return res.status(400).json('fail to create user try again later')
        }
        return res.status(201).json(User)
    } catch (error) {
        return res.status(500).json({
            message: error.message
          });    
    }
}

export const getUserById = async (req, res) => {
  try {
    const userId = req.params.id;  
 
    const User = await UserModel.findById(userId)
    if (!User) {
     return res.status(404).json('Not found')
  }
    return  res.status(201).json(User)

  } catch (error) {
    return res.status(500).json({
        message: error.message
      });
  }
  
  }

export const updateUser = async (req, res) => {
    try {
      const userId = req.params.id;
      const data = req.body;
  console.log(userId);
  
      const result = await UserModel.updateOne(
        {_id:userId },
        { $set: data }
      );
  
      if (result.matchedCount === 0) {
        return res.status(404).json({
          message: "User not found"
        });
      }
      return res.status(200).json({
        message: "User updated successfully"
      });
  
    } catch (error) {
      return res.status(500).json({
        message: error.message
      });
    }
  };  
  
export  const deleteUser = async (req, res) => {
 
 try {
    const userId = req.params.id;
  
    const User = await UserModel.deleteOne({_id:userId});
  
    if (!User) {
      return res.status(404).json({
        message: "User not found"
      });
    }
  
    return res.status(200).json({ message: "User deleted successfully"});
 } catch (error) {
    return res.status(500).json({
        message: error.message
      });
 }
   
  };
  

