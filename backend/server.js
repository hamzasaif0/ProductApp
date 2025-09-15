import express from 'express';
import dotenv from 'dotenv';
import path from 'path'
import mongoose, { connect } from 'mongoose';
import { connectDB } from './config/db.js';

import router from './routes/products.route.js';
dotenv.config();
const Port = process.env.PORT ;
const __dirname = path.resolve();
const app = express();
app.use(express.json());
app.use('/api/products',router);
if(process.env.NODE_ENV === 'production'){
    app.use(express.static(path.join(__dirname,'/frontend/dist')));
   app.get(/.*/, (req, res) => {
  res.sendFile(path.resolve(__dirname, 'frontend', 'dist', 'index.html'));
});
}
app.listen(Port, () => {
    
connectDB();
console.log('Server is running on port'+Port,'hello')
 

}


);

