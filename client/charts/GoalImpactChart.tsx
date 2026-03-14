import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface GoalImpactChartProps {
  data: {
    daily: number;
    short: number;
    mid: number;
    long: number;
  };
}

export const GoalImpactChart: React.FC<GoalImpactChartProps> = ({ data }) => {
  const chartData = [
    { name: 'Daily', impact: data.daily },
    { name: 'Short Term', impact: data.short },
    { name: 'Mid Term', impact: data.mid },
    { name: 'Long Term', impact: data.long },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Goal Impact on Overall Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="impact" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};