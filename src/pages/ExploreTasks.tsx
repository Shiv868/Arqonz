import React, { useState } from 'react';
import { Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import TaskCard from '../components/TaskCard';

const ExploreTasks: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const timeLimitTasks = [
    {
      title: "Creating Awesome Mobile Apps",
      category: "UI/UX Design",
      progress: 90,
      timeLimit: "1 Hour",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
    },
    {
      title: "Creating Fresh Website",
      category: "Web Developer",
      progress: 85,
      timeLimit: "2 Hour",
      image: "https://images.pexels.com/photos/326502/pexels-photo-326502.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
    },
    {
      title: "Creating Color Pallettes",
      category: "UI/UX Design",
      progress: 100,
      timeLimit: "1 Hour",
      image: "https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
    },
    {
      title: "Awesome Design",
      category: "Web Dev",
      progress: 75,
      timeLimit: "3+ Hour",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
    }
  ];

  const newTasks = [
    {
      title: "Creating Mobile App Design",
      category: "UI/UX Design",
      progress: 75,
      daysLeft: 3,
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
    },
    {
      title: "Creating Perfect Website",
      category: "Web Developer",
      progress: 85,
      daysLeft: 4,
      image: "https://images.pexels.com/photos/326502/pexels-photo-326502.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
    },
    {
      title: "Mobile App Design",
      category: "UI/UX Design",
      progress: 65,
      daysLeft: 3,
      image: "https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
    },
    {
      title: "Creating Fresh Website",
      category: "Android Dev",
      progress: 90,
      daysLeft: 1,
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Explore Task</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search Task"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <span className="text-sm text-gray-600">Category</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-gray-300"></div>
            <span className="text-sm text-gray-600">Sort By: Deadline</span>
          </div>
        </div>
      </div>

      {/* Time Limit Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Time Limit</h3>
          <div className="flex space-x-2">
            <button className="p-1 rounded hover:bg-gray-100">
              <ChevronLeft className="h-4 w-4 text-gray-600" />
            </button>
            <button className="p-1 rounded hover:bg-gray-100">
              <ChevronRight className="h-4 w-4 text-gray-600" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {timeLimitTasks.map((task, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
              <img
                src={task.image}
                alt={task.title}
                className="w-full h-32 object-cover"
              />
              <div className="p-4">
                <h4 className="font-medium text-gray-900 mb-1">{task.title}</h4>
                <p className="text-xs text-gray-500 mb-3">{task.category}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Progress</span>
                    <span className="text-xs font-medium text-blue-600">{task.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className="bg-blue-600 h-1.5 rounded-full" 
                      style={{ width: `${task.progress}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center text-xs text-gray-600">
                    <Clock className="h-3 w-3 mr-1" />
                    {task.timeLimit}
                  </div>
                  <div className="flex -space-x-1">
                    <img className="w-5 h-5 rounded-full border border-white" src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=20&h=20&fit=crop&crop=face" alt="" />
                    <img className="w-5 h-5 rounded-full border border-white" src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=20&h=20&fit=crop&crop=face" alt="" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Task Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">New Task</h3>
          <div className="flex space-x-2">
            <button className="p-1 rounded hover:bg-gray-100">
              <ChevronLeft className="h-4 w-4 text-gray-600" />
            </button>
            <button className="p-1 rounded hover:bg-gray-100">
              <ChevronRight className="h-4 w-4 text-gray-600" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {newTasks.map((task, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
              <img
                src={task.image}
                alt={task.title}
                className="w-full h-32 object-cover"
              />
              <div className="p-4">
                <h4 className="font-medium text-gray-900 mb-1">{task.title}</h4>
                <p className="text-xs text-gray-500 mb-3">{task.category}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Progress</span>
                    <span className="text-xs font-medium text-blue-600">{task.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className="bg-blue-600 h-1.5 rounded-full" 
                      style={{ width: `${task.progress}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center text-xs text-gray-600">
                    <Clock className="h-3 w-3 mr-1" />
                    {task.daysLeft} Days Left
                  </div>
                  <div className="flex -space-x-1">
                    <img className="w-5 h-5 rounded-full border border-white" src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=20&h=20&fit=crop&crop=face" alt="" />
                    <img className="w-5 h-5 rounded-full border border-white" src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=20&h=20&fit=crop&crop=face" alt="" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExploreTasks;