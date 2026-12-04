import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
});

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: 'Name, email and password are required!' });
    }
    if (await User.findOne({ email })) {
      return res.status(400).json({ message: 'That email is already taken!' });
    }

    const user = await User.create({ name, email, password });
    res
      .status(201)
      .json({ token: signToken(user._id), user: formatUser(user) });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    // .select('+password) means I DO want the hidden password this time
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.isCorrectPassword(password))) {
      return res.status(400).json({ message: 'Incorrect email or password.' });
    }

    res.json({ token: signToken(user._id), user: formatUser(user) });
  } catch (error) {
    next(error);
  }
};

export const getMe = (req, res) => {
  res.json({ user: formatUser(req.user) });
};
