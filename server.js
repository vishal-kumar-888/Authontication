const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const morgan = require('morgan');

const DatabaseConnection = require('./config/db');


class Server {
    constructor() {
        this.app = express();
        dotenv.config({path: path.join(__dirname, 'config', '.env')});
        this.PORT = process.env.PORT || 8000;
        this.app.use(morgan('dev'));
        // Connect to the database
        DatabaseConnection.connect();
    }

    routes(){
        this.app.get('/', (req,res)=>{
            res.send("Hello World");
        })
    }

    startListening(){
        this.routes();
        this.app.listen(this.PORT,()=>{
             console.log(`Server is running on port ${this.PORT}`);
        })
    }
}

let server = new Server();
server.startListening();
