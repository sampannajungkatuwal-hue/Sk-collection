const mongoose = require('mongoose');
const Admin = require('./models/Admin'); // Assuming Admin model is accessible

const MONGO_URI = 'mongodb+srv://Admin:sampanna20@cluster0.uj6skx6.mongodb.net/?appName=cluster0';

const deleteAdmins = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB Connected...');

    const result = await Admin.deleteMany({});
    console.log(`${result.deletedCount} Admin users deleted.`);

    await mongoose.disconnect();
    console.log('MongoDB Disconnected.');
    process.exit(0);
  } catch (err) {
    console.error('Error deleting admins:', err.message);
    process.exit(1);
  }
};

deleteAdmins();
