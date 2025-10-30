import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ 
    apiKey: process.env.GEMINI_API_KEY, 
});

export async function POST(request: Request) { 
    try {
        const body = await request.json();
        const userMessage = body.message;

        const response = await ai.models.generateContent({
            model: 'gemini-1.5-flash',
            contents: userMessage,
        });

        const aiResponseText = response.text;

        return NextResponse.json({ text: aiResponseText });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Gagal menghubungi server Gemini.' },
            { status: 500 }
        );
    }
}