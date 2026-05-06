const mongoose = require('mongoose');

class DatabaseConnection {
    async connect() {
        try {
            if (!process.env.MONGO_URI) {
                console.error("MONGO_URI is not defined in environment variables");
                return null;  // Exit gracefully instead of throwing
            }
            
            const connection = await mongoose.connect(process.env.MONGO_URI, {
                useNewUrlParser: true,
                useUnifiedTopology: true,
            });

            console.log("Database connected successfully");
            
            // Fix 'this' binding using arrow functions
            mongoose.connection.on('error', (error) => {
                console.error('MongoDB Connection error:', error);
                // Now you can call this.connect() if needed
            });
            
            mongoose.connection.on('disconnected', () => {
                console.log('MongoDB disconnected. Attempting to reconnect...');
                this.connect();  // ✅ This WILL run now
            });
            
            return connection;

        } catch (error) {
            console.error('Database connection error:', error.message);
            
            // This setTimeout WILL run because no throw
            setTimeout(() => {
                console.log('Retry database connection...');
                this.connect();  // ✅ This WILL run now
            }, 500);
        }
    }
}

module.exports = new DatabaseConnection();