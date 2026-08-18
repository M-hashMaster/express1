import mongoose from "mongoose";

const Connection = async () => {

    try {
       await mongoose.connect(process.env.DB_URI)
        console.log("DB Connected ☘️");

        
    } catch (error) {
    console.log(error);
    
    }
}

export default Connection