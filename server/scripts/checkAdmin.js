const dotenv = require('dotenv');
dotenv.config({ path: __dirname + '/../.env' });

const connectDB = require('../config/db');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

async function checkAdmin() {
  await connectDB();
  const email = process.argv[2] || 'admin@example.com';
  const password = process.argv[3] || 'admin123';

  try {
    const user = await User.findOne({ email });
    if (!user) {
      console.log('❌ Admin user not found with email:', email);
      process.exit(1);
    }

    console.log('✅ Admin user found:');
    console.log('  - ID:', user._id);
    console.log('  - Name:', user.name);
    console.log('  - Email:', user.email);
    console.log('  - Role:', user.role);
    console.log('  - Has password:', !!user.password);
    console.log('  - Password hash length:', user.password ? user.password.length : 0);

    if (password) {
      const isMatch = await bcrypt.compare(password, user.password);
      console.log('  - Password match:', isMatch ? '✅ YES' : '❌ NO');
      
      if (!isMatch) {
        console.log('\n⚠️  Password does not match!');
        console.log('   Try running: node server/scripts/createAdmin.js ' + email + ' ' + password);
      }
    }

    if (user.role !== 'admin') {
      console.log('\n⚠️  User role is not "admin", it is:', user.role);
      console.log('   Updating role to admin...');
      user.role = 'admin';
      await user.save();
      console.log('   ✅ Role updated to admin');
    }

    process.exit(0);
  } catch (err) {
    console.error('❌ Error checking admin:', err);
    process.exit(1);
  }
}

checkAdmin();

