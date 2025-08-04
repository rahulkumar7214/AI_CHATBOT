import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.Db_url, {
      dbName: "Chatbotuser",
    });

    console.log("Mongo db connected bondu");
  } catch (error) {
    console.log(error);
  }
};

export default connectDb;