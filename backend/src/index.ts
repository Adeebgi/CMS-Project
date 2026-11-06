import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import { connection } from './Database/index.js';
import { User } from './Database/models/User.js';
import { Category } from './Database/models/Category.js';
import { Post } from './Database/models/Post.js';
import { Comment} from 'sequelize-typescript';  
import { Token } from './Database/models/Token.js';
import { Tag } from './Database/models/Tag.js';
import { PostTags } from './Database/models/PostTags.js';
import categoryRoutes from './routes/category.routes.js';


const app = express();
const port = process.env.PORT || 3000; 


//this line of two code used when you creating your api. it is body parser, it parses incoming requests with JSON payloads
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// creating our first endpoint
app.use('/api/categories', categoryRoutes);
// to start a server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

// Sync database first, then activate the server listener loop
async function startServer() {
  try {
    // Authenticate connection credentials
    await connection.authenticate();
    console.log('Connection to MySQL has been established successfully.');

    // Sync models with TablePlus database (creates tables if missing)
    await connection.sync({ alter: true }); 
    console.log('Database schema synchronized successfully!');

    // Start the persistent network server loop
    app.listen(port, () => {
        console.log(`Server is permanently listening on: http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Database connection or syncing failed:', error);
    // process.exit(1); // Force an error exit if the database configuration breaks
  }
}

startServer();


//applying change to the server automatically 
// need to install npm install install --save-dev typescript@6
// add to the script of index.ts ( "dev": "nodemon --watch src --ext ts --exec npx tsx src/index.ts")
//npm install --save-dev tsx
//npm run dev

// applying db. configuration using the the https://www.npmjs.com/package/sequelize-typescript


