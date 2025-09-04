import React from 'react';
import { CheckSquare, Star } from 'lucide-react';

interface MentorCardProps {
  name: string;
  title: string;
  taskCount: number;
  rating: number;
  reviewCount: number;
  avatar: string;
  isFollowed: boolean;
  compact?: boolean;
  bio?: string;
}

const MentorCard: React.FC<MentorCardProps> = ({
  name,
  title,
  taskCount,
  rating,
  reviewCount,
  avatar,
  isFollowed,
  compact = false,
  bio
}) => {
  if (compact) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-3">
          <img
            src={avatar}
            alt={name}
            className="w-10 h-10 rounded-full"
          />
          <button className={`text-xs px-3 py-1 rounded-full transition-colors ${
            isFollowed 
              ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' 
              : 'text-blue-600 hover:bg-blue-50'
          }`}>
            {isFollowed ? 'Followed' : '+ Follow'}
          </button>
        </div>
        
        <h4 className="font-medium text-gray-900 mb-1">{name}</h4>
        <p className="text-xs text-gray-500 mb-3">{title}</p>
        
        <div className="flex items-center justify-between text-xs text-gray-600">
          <div className="flex items-center">
            <CheckSquare className="h-3 w-3 mr-1" />
            {taskCount} Task
          </div>
          <div className="flex items-center">
            <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
            {rating} ({reviewCount} Reviews)
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-4">
      <img
        src={avatar}
        alt={name}
        className="w-12 h-12 rounded-full"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h4 className="font-medium text-gray-900">{name}</h4>
          <button className={`text-sm px-3 py-1 rounded-full transition-colors ${
            isFollowed 
              ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' 
              : 'text-blue-600 hover:bg-blue-50'
          }`}>
            {isFollowed ? 'Followed' : '+ Follow'}
          </button>
        </div>
        <p className="text-sm text-gray-500 mb-2">{title}</p>
        
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center">
            <CheckSquare className="h-4 w-4 mr-1" />
            {taskCount} Task
          </div>
          <div className="flex items-center">
            <Star className="h-4 w-4 mr-1 fill-yellow-400 text-yellow-400" />
            {rating} ({reviewCount} Reviews)
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorCard;