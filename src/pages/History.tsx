"use client";
import Header from "@/components/Header";
import HydrationChart from "@/components/HydrationChart";
import { MadeWithApplaa } from "@/components/made-with-applaa";
import { Link } from "@tanstack/react-router";

const History = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center space-x-2 mb-8">
          <Link to="/" className="text-blue-500 hover:underline">&larr; Back to Home</Link>
          <h1 className="text-3xl font-bold text-gray-800">Hydration History</h1>
        </div>
        <HydrationChart />
      </main>
      <footer className="mt-auto">
        <MadeWithApplaa />
      </footer>
    </div>
  );
};

export default History;