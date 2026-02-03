const Customer = require('../models/Customer');

// Get all customers
exports.getCustomers = async (req, res) => {
    const customers = await Customer.find();
    res.json(customers);
};

// Add a customer
exports.addCustomer = async (req, res) => {
    const newCustomer = new Customer(req.body);
    await newCustomer.save();
    res.json({ msg: 'Customer Added' });
};