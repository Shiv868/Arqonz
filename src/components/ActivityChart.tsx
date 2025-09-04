import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const ActivityChart: React.FC = () => {
  const data = [
    { day: 'S', tasks: 1 },
    { day: 'M', tasks: 2 },
    { day: 'T', tasks: 3 },
    { day: 'W', tasks: 2.5 },
    { day: 'T', tasks: 2 },
    { day: 'F', tasks: 2.8 },
    { day: 'S', tasks: 2.2 },
  ];

  return (
    <div className="h-32">
      <div className="flex justify-end mb-2">
        <span className="bg-gray-900 text-white text-xs px-2 py-1 rounded">2 Task</span>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis 
            dataKey="day" 
            axisLine={false} 
            tickLine={false}
            tick={{ fontSize: 12, fill: '#9CA3AF' }}
          />
          <YAxis hide />
          <Line 
            type="monotone" 
            dataKey="tasks" 
            stroke="#4F46E5" 
            strokeWidth={2}
            dot={{ fill: '#4F46E5', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, fill: '#4F46E5' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ActivityChart;