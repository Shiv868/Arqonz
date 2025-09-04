import React from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import ActivityChart from '../components/ActivityChart';
import TaskCard from '../components/TaskCard';
import MentorCard from '../components/MentorCard';
import Calendar from '../components/Calendar';

const Dashboard: React.FC = () => {
  const currentUser = "Dennis Nzioki";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Hi, {currentUser}</h1>
        <p className="text-gray-600">Let's finish your task today!</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Running Task & Activity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-900 text-white p-6 rounded-xl">
              <h3 className="text-sm font-medium text-gray-300 mb-2">Running Task</h3>
              <div className="text-4xl font-bold mb-2">65</div>
              <div className="flex items-center space-x-4">
                <div className="text-2xl font-semibold">45%</div>
                <div>
                  <div className="text-2xl font-semibold">100</div>
                  <div className="text-sm text-gray-400">Task</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Activity</h3>
                <span className="text-sm text-gray-500">This Week</span>
              </div>
              <ActivityChart />
            </div>
          </div>

          {/* Monthly Mentors */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Monthly Mentors</h3>
              <div className="flex space-x-2">
                <button className="p-1 rounded hover:bg-gray-100">
                  <ChevronLeft className="h-4 w-4 text-gray-600" />
                </button>
                <button className="p-1 rounded hover:bg-gray-100">
                  <ChevronRight className="h-4 w-4 text-gray-600" />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <MentorCard
                name="Curious George"
                title="UI/UX Design"
                taskCount={40}
                rating={4.7}
                reviewCount={750}
                avatar="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face"
                isFollowed={false}
              />
              <MentorCard
                name="Abraham Lincoln"
                title="3D Design"
                taskCount={32}
                rating={4.9}
                reviewCount={510}
                avatar="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face"
                isFollowed={true}
              />
            </div>
          </div>

          {/* Upcoming Tasks */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Upcoming Task</h3>
              <div className="flex space-x-2">
                <button className="p-1 rounded hover:bg-gray-100">
                  <ChevronLeft className="h-4 w-4 text-gray-600" />
                </button>
                <button className="p-1 rounded hover:bg-gray-100">
                  <ChevronRight className="h-4 w-4 text-gray-600" />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TaskCard
                title="Creating Mobile App Design"
                category="UI/UX Design"
                progress={75}
                daysLeft={3}
                image="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
                avatars={[
                  'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face',
                  'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face'
                ]}
              />
              <TaskCard
                title="Creating Perfect Website"
                category="Web Developer"
                progress={85}
                daysLeft={4}
                image="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
                avatars={[
                  'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face',
                  'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face'
                ]}
              />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <Calendar />
          
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Task Today</h3>
              <button className="p-1 rounded hover:bg-gray-100">
                <div className="w-6 h-6 flex items-center justify-center">
                  <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full ml-1"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full ml-1"></div>
                </div>
              </button>
            </div>
            
            <div className="space-y-4">
              <img
                src="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=150&fit=crop"
                alt="Task"
                className="w-full h-32 object-cover rounded-lg"
              />
              <h4 className="font-medium text-gray-900">Creating Awesome Mobile Apps</h4>
              <p className="text-sm text-gray-600">UI/UX Designer</p>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Progress</span>
                  <span className="text-sm font-medium text-blue-600">90%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>
              
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="h-4 w-4 mr-1" />
                1 Hour
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">1</span>
                  <span>Understanding the tools in Figma</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center text-xs">2</span>
                  <span>Understand the basics of making designs</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center text-xs">3</span>
                  <span>Design a mobile application with figma</span>
                </div>
              </div>
              
              <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Go To Detail
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;