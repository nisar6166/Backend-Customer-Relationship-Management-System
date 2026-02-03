const mongoose = require('mongoose');
const CustomerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    contact_info: { type: String, required: true },
    status: { type: String, default: 'Active' }
});
module.exports = mongoose.model('Customer', CustomerSchema);