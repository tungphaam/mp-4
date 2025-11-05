"use client";

import { useState } from "react";

export default function HomePage() {
    const [title, setTitle] = useState("");
    const [movie, setMovie] = useState<any>(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!title) return;

        setLoading(true);
        setError("");
        setMovie(null);

        try {
            const res = await fetch(`/api/movies?title=${title}`);
            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Movie not found");
            } else {
                setMovie(data);
            }
        } catch (err) {
            setError("Failed to fetch movie");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="max-w-xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6 text-center">🎬 Movie Search</h1>

            {/* Search Input */}
            <div className="flex gap-2 mb-6">
                <input
                    type="text"
                    placeholder="Enter movie title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="flex-grow border p-2 rounded-md"
                />
                <button 
                    onClick={handleSearch}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
                >
                    Search
                </button>
            </div>

            {/* Loading State */}
            {loading && <p className="text-gray-500">Loading...</p>}


            {/* Error State */}
            {error && <p className="text-red-500">{error}</p>}

            {/* Movie Display */}
            {movie && (
                <div className="mt-6 border p-4 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold">{movie.Title} ({movie.Year})</h2>
                    {movie.Poster != "N/A" && (
                        <img
                            src={movie.Poster}
                            alt={movie.Title}
                            className="mt-4 w-48 rounded-md"
                        />
                    )}
                    <p className="mt-4"><strong>🎭 Genre:</strong> {movie.Genre}</p>
                    <p><strong>⭐ IMDb Rating:</strong> {movie.imdbRating}</p>
                    <p className="mt-2 text-gray-700"><strong>📖 Plot:</strong> {movie.Plot}</p>
                </div>
            )}
        </main>
    );
}
