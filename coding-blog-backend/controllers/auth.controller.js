import User from '../models/auth.schema.js';
import { hashPassword, comparePassword } from '../utils/hashedPassword.js';
import { generateToken } from '../utils/genToken.js';

// Register User
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await hashPassword(password);

    user = new User({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();

    // Optionally log in the user immediately after registration
    // const token = generateToken(user._id, user.name);
    // res.status(201).json({ message: 'User registered successfully', token, user: { id: user._id, name: user.name, email: user.email } });
    res.status(201).json({ message: 'User registered successfully. Please login.' });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Login User
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    const token = generateToken(user._id, user.name);
    res.json({ message: 'Logged in successfully', token, user: { id: user._id, name: user.name, email: user.email } });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};