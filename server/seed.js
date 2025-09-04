import mongoose from 'mongoose';
import User from './models/User.js';
import Task from './models/Task.js';
import Message from './models/Message.js';
import dotenv from 'dotenv';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});
    await Message.deleteMany({});
    
    // Create sample users
    const users = await User.create([
      {
        name: 'Dennis Nzioki',
        email: 'dennis@example.com',
        password: 'password123',
        role: 'user',
        avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face'
      },
      {
        name: 'Curious George',
        email: 'george@example.com',
        password: 'password123',
        role: 'mentor',
        title: 'UI/UX Design',
        rating: 4.7,
        reviewCount: 750,
        taskCount: 40,
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face'
      },
      {
        name: 'Abraham Lincoln',
        email: 'abraham@example.com',
        password: 'password123',
        role: 'mentor',
        title: '3D Design',
        rating: 4.9,
        reviewCount: 510,
        taskCount: 32,
        isFollowed: true,
        avatar: 'https://images.pexels.com/photos/2007647/pexels-photo-2007647.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face'
      },
      {
        name: 'Angelle Crison',
        email: 'angelle@example.com',
        password: 'password123',
        role: 'mentor',
        title: 'Web Developer',
        rating: 4.8,
        reviewCount: 630,
        taskCount: 45,
        avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face'
      }
    ]);
    
    // Create sample tasks
    await Task.create([
      {
        title: 'Creating Mobile App Design',
        description: 'Design a modern mobile application with Figma',
        category: 'UI/UX Design',
        progress: 75,
        timeLimit: '3 Days',
        daysLeft: 3,
        assignedUsers: [users[0]._id, users[1]._id],
        image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
        createdBy: users[1]._id
      },
      {
        title: 'Creating Perfect Website',
        description: 'Build a responsive website using modern technologies',
        category: 'Web Developer',
        progress: 85,
        timeLimit: '4 Days',
        daysLeft: 4,
        assignedUsers: [users[0]._id, users[3]._id],
        image: 'https://images.pexels.com/photos/326502/pexels-photo-326502.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
        createdBy: users[3]._id
      },
      {
        title: 'Creating Awesome Mobile Apps',
        description: 'Learn the fundamentals of mobile app design and development',
        category: 'UI/UX Design',
        progress: 90,
        timeLimit: '1 Hour',
        daysLeft: 1,
        assignedUsers: [users[0]._id],
        image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
        createdBy: users[1]._id,
        status: 'active'
      }
    ]);
    
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();