const mongoose = require('mongoose');

const mongoURI = "mongodb+srv://sainiaakash2226_db_user:Aaka12345@cluster0.ivsqmkw.mongodb.net/gofood";

const mongoDB = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("MongoDB connected successfully");
    const fetch_data=await mongoose.connection.db.collection("fooditem");
   const data = await fetch_data.find({}).toArray();

    console.log();
  } catch (error) {
    console.log("MongoDB connection failed");
    console.error(error);
  }
};

module.exports = mongoDB;