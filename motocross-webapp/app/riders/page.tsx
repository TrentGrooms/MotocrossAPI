"use client";

import { useEffect, useState } from "react";
import { Rider } from "../types";

const api = "http://localhost:5207/api/riderstats";



export default function Riders() {
  const [riders, setRiders] = useState<Rider[]>([]);

    useEffect(() => {
        fetch(api)
            .then((response) => response.json())
            .then((data) => setRiders(data))
            .catch((error) => console.error("Error fetching riders:", error));
    }, []);

  return (
    <div className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-medium mb-6">Riders</h1>
        <div className="bg-white border border-black/10 rounded-xl overflow-hidden">

            <table className="min-w-full text-sm">
                <thead>
                    <tr className="border-b border-black/10">
                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Name</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Races</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Win %</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Podium %</th>
                    </tr>
                </thead>

                <tbody>
                    {riders.map((rider) => (
                        <tr key={rider.id} className="border-b border-black/6 last:border-0 hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-3 font-medium">{rider.riderName}</td>
                            <td className="px-4 py-3">{rider.totalRaces}</td>
                            <td className="px-4 py-3">{rider.winPercentage.toFixed(2)}%</td>
                            <td className="px-4 py-3">{rider.podiumPercentage.toFixed(2)}%</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  );
}