import React from 'react';
import { Clock } from 'lucide-react';

interface TaskCardProps {
  title: string;
  category: string;
  progress: number;
  daysLeft?: number;
  timeLimit?: string;
  image: string;
  avatars?: string[];
}

const TaskCard: React.FC<TaskCardProps> = ({
  title,
  category,
  progress,
  daysLeft,
  timeLimit,
  image,
  avatars = []
}) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <img
        src={image}
        alt={title}
        className="w-full h-32 object-cover"
      />
      <div className="p-4">
        <h4 className="font-medium text-gray-900 mb-1">{title}</h4>
        <p className="text-sm text-gray-500 mb-3">{category}</p>
        
        <div className="space-y-2 mb-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Progress</span>
            <span className="text-sm font-medium text-blue-600">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="h-4 w-4 mr-1" />
            {daysLeft ? `${daysLeft} Days Left` : timeLimit}
          </div>
          {avatars.length > 0 && (
            <div className="flex -space-x-1">
              {avatars.slice(0, 3).map((avatar, index) => (
                <img
                  key={index}
                  className="w-6 h-6 rounded-full border-2 border-white"
                  src={avatar}
                  alt=""
                />
              ))}
              {avatars.length > 3 && (
                <div className="w-6 h-6 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center">
                  <span className="text-xs text-gray-600">+{avatars.length - 3}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;