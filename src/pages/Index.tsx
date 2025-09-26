"use client";
import Header from "@/components/Header";
import WaterIntakeTracker from "@/components/WaterIntakeTracker";
import { MadeWithApplaa } from "@/components/made-with-applaa";
import { cn } from "@/lib/utils";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Stay Hydrated with HydraFlow
          </h1>
          <p className="text-xl text-gray-600">Track your water intake, get reminders, and see your progress.</p>
        </div>
        <WaterIntakeTracker />
      </main>
      <footer className="mt-auto">
        <MadeWithApplaa />
      </footer>
    </div>
  );
};

export default Index;