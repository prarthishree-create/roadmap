import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface StrategyScoreChartProps {
  data: {
    goalCompletion: number;
    consistency: number;
    network: number;
    learning: number;
    research: number;
  };
}

export const StrategyScoreChart: React.FC<StrategyScoreChartProps> = ({ data }) => {
  const chartData = [
    {
      name: 'Strategy Score',
      goalCompletion: data.goalCompletion,
      consistency: data.consistency,
      network: data.network,
      learning: data.learning,
      research: data.research,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Strategy Score Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="goalCompletion" stackId="a" fill="#8884d8" />
            <Bar dataKey="consistency" stackId="a" fill="#82ca9d" />
            <Bar dataKey="network" stackId="a" fill="#ffc658" />
            <Bar dataKey="learning" stackId="a" fill="#ff7300" />
            <Bar dataKey="research" stackId="a" fill="#00ff00" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};