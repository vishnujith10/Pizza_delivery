const mongoose = require("mongoose");
require('dotenv').config();

if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is not defined in environment variables');
    process.exit(1);
}

const mongoURL = process.env.MONGO_URI;

const connectDB = async () => {
    try {
        await mongoose.connect(mongoURL);
        console.log('MongoDB Connection Successful');
    } catch (error) {
        console.error('MongoDB Connection Failed:', error.message);
        console.error('Please check your MongoDB connection string and make sure your IP is whitelisted in MongoDB Atlas');
        process.exit(1);
    }
};

connectDB();

module.exports = mongoose;


// mongoose.connect(mongoURL, {useUnifiedTopology:true, useNewUrlParser:true})