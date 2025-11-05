export default function AboutPage() {
    return (
        <main className="max-w-2xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-4">📌 About This App</h1>

            <p className="text-lg">
                This website uses the <strong>OMDb API (Open Movie Database)</strong> to fetch information
                about movies and TV shows such as title, year, poster, plot, and IMDb rating.
            </p>

            <p className="mt-4">
                It was built using <strong>Next.js App Router</strong>, meaning:
            </p>

            <ul className="list-disc ml-6 space-y-2">
                <li>Server-side API routes are used to keep the API key <strong>hidden</strong>.</li>
                <li>Movie data is fetched securely from <code>/api/movies</code> instead of exposing the key in the browser.</li>
                <li>The app is fully client-side interactive using React hooks.</li>
                <li>Environment variables are stored in <code>.env.local</code>.</li>
            </ul>

            <p className="mt-6 text-gray-500">
                Created for mp-4
            </p>
        </main>
    );
}
