"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const api = "http://localhost:5207/api/riderstats";

export default function AddRider() {
    const [form, setForm] = useState({
        riderName: "",
        totalRaces: 0,
        totalWins: 0,
        totalPodiums: 0,
    });
    
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        await fetch(api, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify( {
                riderName: form.riderName,
                totalRaces: Number(form.totalRaces),
                totalWins: Number(form.totalWins),
                totalPodiums: Number(form.totalPodiums)
            })
        });

        setForm({
            riderName: "",
            totalRaces: 0,
            totalWins: 0,
            totalPodiums: 0,
        });
        router.push("/riders");

    };

    return (
        <div className="max-w-md mx-auto p-8">
            <h1 className="text-2xl font-medium mb-6">Add New Rider</h1>
            <div className="bg-white border border-black/10 rounded-xl p-6">
                 <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    <div>
                        <label className="block text-xs text-gray-500 mb-1.5">Rider name</label>
                        <input name="riderName" type="text" value={form.riderName} onChange={handleChange} required
                        className="w-full px-3 py-2 text-sm border border-black/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/10" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                        <label className="block text-xs text-gray-500 mb-1.5">Total races</label>
                        <input name="totalRaces" type="number" value={form.totalRaces} onChange={handleChange} required
                            className="w-full px-3 py-2 text-sm border border-black/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/10" />
                        </div>
                        <div>
                        <label className="block text-xs text-gray-500 mb-1.5">Total wins</label>
                        <input name="totalWins" type="number" value={form.totalWins} onChange={handleChange} required
                            className="w-full px-3 py-2 text-sm border border-black/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/10" />
                        </div>
                        <div>
                        <label className="block text-xs text-gray-500 mb-1.5">Total podiums</label>
                        <input name="totalPodiums" type="number" value={form.totalPodiums} onChange={handleChange} required
                            className="w-full px-3 py-2 text-sm border border-black/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/10" />
                        </div>
                    </div>

                    <button type="submit"
                        className="mt-2 bg-gray-900 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
                        Add rider
                    </button>

                </form>
            </div>
        </div>

    );  
}
