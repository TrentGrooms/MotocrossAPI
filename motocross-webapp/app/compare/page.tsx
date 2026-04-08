"use client";

import { useEffect, useState } from "react";
import { Rider, CompareResult } from "../types";

const api = "http://localhost:5207/api/riderstats";

export default function Compare() {
  const [riders, setRiders] = useState<Rider[]>([]);
  const [r1, setR1] = useState("");
  const [r2, setR2] = useState("");
  const [results, setResults] = useState<CompareResult | null>(null);

  useEffect(() => {
    fetch(api)
      .then((response) => response.json())
      .then((data) => {
        setRiders(data);
      });
  }, []);

  const handleCompare = async () => {
    const rider1 = riders.find((r) => r.id === Number(r1));
    const rider2 = riders.find((r) => r.id === Number(r2));

    const response = await fetch(`${api}/compare`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify([rider1, rider2]),
    });
    const data = await response.json();
    setResults(data);
  };

    const rider1Data = riders.find((r) => r.id === Number(r1));
    const rider2Data = riders.find((r) => r.id === Number(r2));

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-2xl font-medium mb-6">Compare riders</h1>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div>
          <label className="block text-xs text-gray-500 mb-1.5">Rider 1</label>
          <select
            value={r1}
            onChange={(e) => setR1(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-black/15 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-black/10"
          >
            <option value="">Select rider</option>
            {riders.map((r) => (
              <option key={r.id} value={r.id}>
                {r.riderName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-gray-500 mb-1.5">Rider 2</label>
          <select
            value={r2}
            onChange={(e) => setR2(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-black/15 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-black/10"
          >
            <option value="">Select rider</option>
            {riders.map((r) => (
              <option key={r.id} value={r.id}>
                {r.riderName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={handleCompare}
        disabled={!r1 || !r2}
        className="bg-gray-900 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 disabled:opacity-40 transition-colors"
      >
        Compare
      </button>

      {results && rider1Data && rider2Data && (
        <div className="mt-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="font-medium mb-3">{rider1Data.riderName}</p>
              <div className="flex justify-between text-sm py-1.5 border-b border-black/6">
                <span className="text-gray-500">Win %</span>
                <span>{rider1Data.winPercentage.toFixed(2)}%</span>
              </div>
              <div className="flex justify-between text-sm py-1.5 border-b border-black/6">
                <span className="text-gray-500">Podium %</span>
                <span>{rider1Data.podiumPercentage.toFixed(2)}%</span>
              </div>
              <div className="flex justify-between text-sm py-1.5">
                <span className="text-gray-500">Races</span>
                <span>{rider1Data.totalRaces}</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <p className="font-medium mb-3">{rider2Data.riderName}</p>
              <div className="flex justify-between text-sm py-1.5 border-b border-black/6">
                <span className="text-gray-500">Win %</span>
                <span>{rider2Data.winPercentage.toFixed(2)}%</span>
              </div>
              <div className="flex justify-between text-sm py-1.5 border-b border-black/6">
                <span className="text-gray-500">Podium %</span>
                <span>{rider2Data.podiumPercentage.toFixed(2)}%</span>
              </div>
              <div className="flex justify-between text-sm py-1.5">
                <span className="text-gray-500">Races</span>
                <span>{rider2Data.totalRaces}</span>
              </div>
            </div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3 text-sm text-emerald-800">
            {results.winner} leads by {results.difference.toFixed(2)}% win rate
          </div>
        </div>
      )}
    </div>
  );
}
