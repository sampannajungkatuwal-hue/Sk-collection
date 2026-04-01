const mongoose = require('mongoose');
const Admin = require('./models/Admin'); // Assuming Admin model is accessible

const MONGO_URI = 'mongodb+srv://Admin:sampanna20@cluster0.uj6skx6.mongodb.net/?appName=cluster0';

const findAdmins = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB Connected...');

    const admins = await Admin.find({});
    if (admins.length === 0) {
      console.log('No Admin users found.');
    } else {
      console.log(`${admins.length} Admin users found:`);
      admins.forEach(admin => console.log(`- ID: ${admin._id}, Name: ${admin.name}, Email: ${admin.email}`));
    }
    
    await mongoose.disconnect();
    console.log('MongoDB Disconnected.');
    process.exit(0);
  } catch (err) {
    console.error('Error finding admins:', err.message);
    process.exit(1);
  }
};

findAdmins();
