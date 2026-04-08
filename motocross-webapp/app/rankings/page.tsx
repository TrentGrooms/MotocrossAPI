"use client";
import { useEffect, useState } from "react";
import { Rider } from "../types";

const api = "http://localhost:5207/api/riderstats";

export default function Rankings() {
  const [riders, setRiders] = useState<Rider[]>([]);

  useEffect(() => {
    fetch(`${api}/rankings`)
      .then((response) => response.json())
      .then((data) => setRiders(data))
      .catch((error) => console.error("Error fetching riders:", error));
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-2xl font-medium mb-2 text-gray-900"> Rider Ranking</h1>
      <p className="text-sm text-gray-500 mb-6">Ranked by win percentage</p>

      <div className="bg-gray-50 border border-black/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-black/10">
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">
                Rank
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">
                Rider
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">
                Races
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">
                Wins
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">
                Win %
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">
                Podium %
              </th>
            </tr>
          </thead>
          <tbody>
            {riders.map((r, i) => (
              <tr
                key={r.id}
                className="border-b border-black/6 last:border-0 hover:bg-gray-100 transition-colors"
              >
                <td className="px-4 py-3 text-gray-900 font-medium">
                    {i + 1}
                </td>
                <td className="px-4 py-3 font-medium text-gray-900">
                  {r.riderName}
                </td>
                <td className="px-4 py-3 text-gray-600">{r.totalRaces}</td>
                <td className="px-4 py-3 text-gray-600">{r.totalWins}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gray-900 rounded-full"
                        style={{ width: `${r.winPercentage}%` }}
                      />
                    </div>
                    <span className="text-gray-900">
                      {r.winPercentage.toFixed(2)}%
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-900">
                  {r.podiumPercentage.toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
