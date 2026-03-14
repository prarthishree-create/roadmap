import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart } from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface GoalProgressChartProps {
  data: {
    daily: Array<{ day: string; value: number; missed: boolean }>;
    short: Array<{ day: string; value: number; missed: boolean }>;
    mid: Array<{ day: string; value: number; missed: boolean }>;
    long: Array<{ day: string; value: number; missed: boolean }>;
  };
  metric: 'hours' | 'tasks' | 'questions';
}

const CustomDot = (props: any) => {
  const { cx, cy, payload } = props;
  if (payload && payload.missed) {
    return <circle cx={cx} cy={cy} r={5} fill="red" />;
  }
  return null;
};

export const GoalProgressChart: React.FC<GoalProgressChartProps> = ({ data, metric: initialMetric }) => {
  const [selectedMetric, setSelectedMetric] = useState<'hours' | 'tasks' | 'questions'>(initialMetric);

  const renderChart = (chartData: Array<{ day: string; value: number; missed: boolean }>) => (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="value" fill="#8884d8" />
        <Line type="monotone" dataKey="value" stroke="#ff7300" strokeWidth={2} dot={<CustomDot />} />
      </ComposedChart>
    </ResponsiveContainer>
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Goal Progress</CardTitle>
          <Select value={selectedMetric} onValueChange={(value: 'hours' | 'tasks' | 'questions') => setSelectedMetric(value)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hours">Hours</SelectItem>
              <SelectItem value="tasks">Tasks</SelectItem>
              <SelectItem value="questions">Questions</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="daily">
          <TabsList>
            <TabsTrigger value="daily">Daily</TabsTrigger>
            <TabsTrigger value="short">Short Term</TabsTrigger>
            <TabsTrigger value="mid">Mid Term</TabsTrigger>
            <TabsTrigger value="long">Long Term</TabsTrigger>
          </TabsList>
          <TabsContent value="daily">{renderChart(data.daily)}</TabsContent>
          <TabsContent value="short">{renderChart(data.short)}</TabsContent>
          <TabsContent value="mid">{renderChart(data.mid)}</TabsContent>
          <TabsContent value="long">{renderChart(data.long)}</TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};