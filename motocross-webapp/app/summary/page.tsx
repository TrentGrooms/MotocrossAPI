"use client";

import { useEffect, useState } from "react";
import { Rider, SummaryResponse } from "../types";

const api = "http://localhost:5207/api/riderstats";





export default function Summary() {
    const [summary, setSummary] = useState<SummaryResponse | null>(null);

    useEffect(() => {
        fetch(`${api}/summary`)
            .then((response) => response.json())
            .then((data: SummaryResponse) => {
                setSummary(data);
            });

    }, []);

    return (
    <div className="max-w-2xl mx-auto p-8">
        <h1 className="text-2xl font-medium mb-6">Summary</h1>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

            <div className="bg-gray-100 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1.5">Total riders</p>
                <p className="text-2xl font-medium">{summary?.totalRiders ?? "—"}</p>
            </div>

            <div className="bg-gray-100 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1.5">Avg win %</p>
                <p className="text-2xl font-medium">{summary ? summary.averageWinPercentage.toFixed(2) + "%" : "—"}</p>
            </div>

            <div className="bg-gray-100 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1.5">Avg podium %</p>
                <p className="text-2xl font-medium">{summary ? summary.averagePodiumPercentage.toFixed(2) + "%" : "—"}</p>
            </div>


        </div>
    </div>
    );
}
