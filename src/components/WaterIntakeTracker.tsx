"use client";
import * as React from "react";
import { useLocalStorage } from "@/hooks/use-local-storage"; // We'll create this hook
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { GlassWater } from "lucide-react";
import { cn } from "@/lib/utils";
import { hydrationQuotes } from "@/data/hydrationQuotes";

interface DailyIntake {
  date: string;
  amount: number; // in ml
}

const DAILY_GOAL = 2000; // 2 liters in ml
const GLASS_SIZE = 250; // ml per glass

const WaterIntakeTracker = () => {
  const [today, setToday] = React.useState(new Date().toISOString().split('T')[0]);
  const [intakes, setIntakes] = useLocalStorage<DailyIntake[]>("hydration-intakes", []);
  const [currentAmount, setCurrentAmount] = React.useState(0);

  React.useEffect(() => {
    const todayIntake = intakes.find(i => i.date === today);
    setCurrentAmount(todayIntake?.amount || 0);
  }, [today, intakes]);

  const addIntake = (amount: number) => {
    setIntakes(prev => {
      const existing = prev.filter(i => i.date !== today);
      const newIntake = { date: today, amount: (existing.find(i => i.date === today)?.amount || 0) + amount };
      return [...existing, newIntake];
    });
    setCurrentAmount(prev => prev + amount);
  };

  const progress = (currentAmount / DAILY_GOAL) * 100;
  const category = progress >= 100 ? 'excellent' : progress >= 70 ? 'good' : 'needsWork';
  const quote = hydrationQuotes[category as keyof typeof hydrationQuotes][Math.floor(Math.random() * hydrationQuotes[category as keyof typeof hydrationQuotes].length)];

  const resetToday = () => {
    setIntakes(prev => prev.filter(i => i.date !== today));
    setCurrentAmount(0);
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200/50">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Today's Hydration</h2>
        <p className="text-gray-600">{today}</p>
      </div>
      <div className="mb-6">
        <Progress value={progress} className="w-full h-4" />
        <p className="text-sm text-gray-600 mt-2">
          {currentAmount}ml / {DAILY_GOAL}ml ({Math.round(progress)}%)
        </p>
      </div>
      <div className="space-y-4 mb-6">
        {[1, 2, 3].map((glasses) => (
          <Button
            key={glasses}
            onClick={() => addIntake(glasses * GLASS_SIZE)}
            variant="outline"
            className="w-full justify-between"
          >
            <span>Add {glasses} Glass{glasses > 1 ? 'es' : ''} ({glasses * GLASS_SIZE}ml)</span>
            <GlassWater className="h-4 w-4" />
          </Button>
        ))}
        <Button onClick={() => addIntake(500)} variant="secondary" className="w-full">
          Custom (500ml)
        </Button>
      </div>
      {progress > 0 && (
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <p className="text-sm font-medium text-blue-800 italic">"{quote}"</p>
        </div>
      )}
      {progress >= 100 && (
        <Button onClick={resetToday} variant="ghost" className="w-full mt-4 text-sm text-gray-500">
          Reset for Tomorrow
        </Button>
      )}
    </div>
  );
};

export default WaterIntakeTracker;