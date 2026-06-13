const mongoose = require('mongoose');
const colors = require('colors');

//mongodb connection
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log(`Database connected successfully: ${mongoose.connection.host}`.green.italic);
    } catch (error) {
        console.error("Error connecting to database:", error, colors.red);
    }
};

module.exports = connectDB;