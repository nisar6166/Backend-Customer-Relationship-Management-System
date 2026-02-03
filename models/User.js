const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['Admin', 'Manager', 'Employee'], default: 'Employee' }
});

// Code to hash the password before saving it
UserSchema.pre('save', async function() {

    if (!this.isModified('password')) return;

    // Generating a salt and hashing the password
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    
});
module.exports = mongoose.model('User', UserSchema);