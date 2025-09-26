"use client";
import * as React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useLocalStorage } from "@/hooks/use-local-storage";

interface DailyIntake {
  date: string;
  amount: number;
}

const HydrationChart = () => {
  const [intakes] = useLocalStorage<DailyIntake[]>("hydration-intakes", [
    // Initial mock data for 7 days
    { date: "2024-01-15", amount: 1800 },
    { date: "2024-01-16", amount: 2200 },
    { date: "2024-01-17", amount: 1500 },
    { date: "2024-01-18", amount: 2000 },
    { date: "2024-01-19", amount: 1900 },
    { date: "2024-01-20", amount: 2100 },
    { date: "2024-01-21", amount: 2300 },
  ]);

  const last7Days = React.useMemo(() => {
    const now = new Date();
    const data: { date: string; amount: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const intake = intakes.find((item: DailyIntake) => item.date === dateStr)?.amount || 0;
      data.push({ date: dateStr, amount: intake });
    }
    return data;
  }, [intakes]);

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200/50 h-96">
      <h3 className="text-xl font-semibold mb-4 text-gray-800">Hydration Trends (Last 7 Days)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={last7Days}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" stroke="#888" tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { weekday: 'short' })} />
          <YAxis stroke="#888" unit="ml" />
          <Tooltip formatter={(value) => [`${value}ml`, 'Intake']} labelFormatter={(label) => `Date: ${new Date(label).toLocaleDateString()}`} />
          <Line type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={3} dot={{ fill: "#3b82f6", strokeWidth: 2 }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HydrationChart;