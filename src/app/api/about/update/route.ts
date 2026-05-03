import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function POST(req: Request) {
    const supabase = await createClient();

    const body = await req.json();
    const { html } = body;
    try {

        if (!html || typeof html !== "string") {
            return NextResponse.json(
                { status: false, message: "Invalid html content" },
                { status: 400 }
            );
        }

        const { error } = await supabase
            .from('about')
            .update({ html })
            .eq('id', 1);

        if (error) {
            console.error('Supabase error:', error);
            return NextResponse.json({ status: false, message: error.message }, { status: 500 });
        }
        return NextResponse.json({ status: true, message: 'successfully updated about' }, { status: 200 });
    } catch (err) {
        console.error('Unexpected error:', err);
        return NextResponse.json({ status: false, message: 'Something went wrong' }, { status: 500 });
    }
}