const bcrypt = require('bcrypt');
const userModel = require('../model/usermodel');

//create a new user
const createUser = async (req, res) => {
    try {
        const { username, email, password, phone, gender } = req.body;

        const existing = await userModel.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const phoneexisting = await userModel.findOne({ phone });
        if (phoneexisting) {
            return res.status(400).json({ message: 'Phone number already exists' });
        }

        //hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        //create user
        const user = new userModel({
            username,
            email,
            password: hashedPassword,
            phone,
            gender
        });
        await user.save();

        return res.status(201).json({ message: 'User created successfully', user });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

//login user
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'User does not exist' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid password' });
        }

        return res.status(200).json({ message: 'User logged in successfully', user });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

module.exports = {
    createUser,
    loginUser
};