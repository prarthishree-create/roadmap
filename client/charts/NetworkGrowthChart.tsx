import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface NetworkGrowthChartProps {
  data: Array<{ date: string; peers: number; strength: number; milestone?: string }>;
}

export const NetworkGrowthChart: React.FC<NetworkGrowthChartProps> = ({ data }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Network Growth</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="peers" stroke="#8884d8" strokeWidth={2} />
            <Line type="monotone" dataKey="strength" stroke="#82ca9d" strokeWidth={2} />
            {data.map((entry, index) => (
              entry.milestone && (
                <ReferenceLine key={index} x={entry.date} stroke="red" label={entry.milestone} />
              )
            ))}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};