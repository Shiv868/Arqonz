import React, { useState } from 'react';
import { Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import MentorCard from '../components/MentorCard';

const ExploreMentors: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const recentMentors = [
    {
      name: "Jessica Jane",
      title: "Web Developer",
      taskCount: 40,
      rating: 4.7,
      reviewCount: 750,
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face",
      isFollowed: false
    },
    {
      name: "Abraham Lincoln",
      title: "3D Design",
      taskCount: 32,
      rating: 4.9,
      reviewCount: 510,
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face",
      isFollowed: true
    },
    {
      name: "Curious George",
      title: "UI/UX Design",
      taskCount: 40,
      rating: 4.7,
      reviewCount: 750,
      avatar: "https://images.pexels.com/photos/2007647/pexels-photo-2007647.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face",
      isFollowed: false
    },
    {
      name: "Anna Smith",
      title: "iOS Developer",
      taskCount: 28,
      rating: 4.8,
      reviewCount: 420,
      avatar: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face",
      isFollowed: false
    }
  ];

  const mentors = [
    {
      name: "Jessica Jane",
      title: "Web Developer",
      bio: "Hi, I'm Jessica Jane. I am a doctoral student at Harvard University majoring in Web...",
      taskCount: 40,
      rating: 4.7,
      reviewCount: 750,
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face",
      isFollowed: false
    },
    {
      name: "Alex Stanton",
      title: "UI/UX Designer",
      bio: "Hi, I'm Alex Stanton. I am a doctoral student at Oxford University majoring in UI/UX...",
      taskCount: 60,
      rating: 4.9,
      reviewCount: 970,
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face",
      isFollowed: true
    },
    {
      name: "Antoine Griezmann",
      title: "Android Developer",
      bio: "Hi, I'm Antoine Griezmann. I'm an Android Developer at Google company...",
      taskCount: 50,
      rating: 4.8,
      reviewCount: 630,
      avatar: "https://images.pexels.com/photos/2007647/pexels-photo-2007647.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face",
      isFollowed: false
    },
    {
      name: "Anna White",
      title: "3D Design",
      bio: "Hi, I'm Anna White. I'm a professional 3D Designer at Blender company...",
      taskCount: 60,
      rating: 4.8,
      reviewCount: 870,
      avatar: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face",
      isFollowed: true
    },
    {
      name: "Richard Kyle",
      title: "2D Design",
      bio: "Hi, I'm Richard Kyle. I'm a professional 2D Designer at Photoshop company...",
      taskCount: 60,
      rating: 4.7,
      reviewCount: 730,
      avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face",
      isFollowed: false
    },
    {
      name: "Julia Phillips",
      title: "iOS Developer",
      bio: "Hi, I'm Julia Phillips. I'm a senior manager at Apple company...",
      taskCount: 60,
      rating: 4.9,
      reviewCount: 910,
      avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop&crop=face",
      isFollowed: false
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Explore Mentors</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search Mentors"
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
            <span className="text-sm text-gray-600">Sort By: Popular</span>
          </div>
        </div>
      </div>

      {/* Recent Mentors */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Mentors</h3>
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
          {recentMentors.map((mentor, index) => (
            <MentorCard key={index} {...mentor} compact />
          ))}
        </div>
      </div>

      {/* All Mentors */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Mentors</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mentors.map((mentor, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start space-x-4">
                <img
                  src={mentor.avatar}
                  alt={mentor.name}
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-gray-900">{mentor.name}</h4>
                    <button className={`text-xs px-3 py-1 rounded-full transition-colors ${
                      mentor.isFollowed 
                        ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' 
                        : 'text-blue-600 hover:bg-blue-50'
                    }`}>
                      {mentor.isFollowed ? 'Followed' : '+ Follow'}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mb-3">{mentor.title}</p>
                  <p className="text-xs text-gray-600 mb-4">{mentor.bio}</p>
                  
                  <div className="flex items-center space-x-4 text-xs text-gray-600">
                    <div className="flex items-center">
                      <CheckSquare className="h-3 w-3 mr-1" />
                      {mentor.taskCount} Task
                    </div>
                    <div className="flex items-center">
                      <div className="text-yellow-400 mr-1">★</div>
                      {mentor.rating} ({mentor.reviewCount} Reviews)
                    </div>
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

export default ExploreMentors;