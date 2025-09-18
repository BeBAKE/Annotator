import { Request, Response } from 'express';
import User from '../models/User';
import { generateToken } from '../middleware/auth';
import { RegisterRequest, LoginRequest, ApiResponse, AuthResponse } from '../types';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password }: RegisterRequest = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      } as ApiResponse);
    }

    const user = await User.create({ name, email, password });
    await user.save();

    const token = generateToken(user._id);

    const response: AuthResponse = {
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      },
      token
    };

    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: response
    } as ApiResponse<AuthResponse>);

  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    } as ApiResponse);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password }: LoginRequest = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      } as ApiResponse);
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      } as ApiResponse);
    }

    const token = generateToken(user._id);

    const response: AuthResponse = {
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      },
      token
    };

    return res.json({
      success: true,
      message: 'Login successful',
      data: response
    } as ApiResponse<AuthResponse>);

  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Login failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    } as ApiResponse);
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;

    res.json({
      success: true,
      message: 'Profile retrieved successfully',
      data: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    } as ApiResponse);

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve profile',
      error: error instanceof Error ? error.message : 'Unknown error'
    } as ApiResponse);
  }
};
