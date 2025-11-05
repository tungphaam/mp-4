import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const title = searchParams.get("title");

    if (!title) {
        return NextResponse.json({ error: 'Missing ?title=' }, { status: 400 });
    }

    const apiKey = process.env.OMDB_API_KEY;
    if (!apiKey) {
        return NextResponse.json(
            { error: 'Server error: Missing API Key' },
            { status: 500 }
        );
    }

    const url = `https://www.omdbapi.com/?t=${title}&apikey=${apiKey}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.Response == 'False') {
            return NextResponse.json({ error: data.Error }, { status: 404 });
        }

        return NextResponse.json(data);
    } catch {
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
