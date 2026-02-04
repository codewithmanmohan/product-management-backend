import mongoose from "mongoose";

const connectDB = async () => {
  try {
    let dbName =
      process.env.NODE_ENV === "development" ? "test" : "mern_product_db";
    let uri = process.env.MONGODB_URI;
    // Remove any trailing slash and db name from URI
    uri = uri.replace(/\/(\w+)?$/, "");
    uri = `${uri}/${dbName}`;

    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}, DB: ${dbName}`);
    return conn;
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

// Handle connection events
mongoose.connection.on("disconnected", () => {
  console.log("MongoDB disconnected");
});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB connection error:", err);
});

export default connectDB;
