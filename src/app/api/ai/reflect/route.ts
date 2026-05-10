import { NextResponse } from "next/server";
import { classifyJournalEntry, getRelevantIslamicReferences, generateReflection } from "@/lib/groq/classifier";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { content } = await req.json();

    if (!content) {
      return NextResponse.json({ error: "Content is required" }, { status: 400 });
    }

    // 1. Classification
    const classification = await classifyJournalEntry(content);
    
    // 2. Lookup references
    const { selectedAyat, selectedHadits } = getRelevantIslamicReferences(
      classification.themes, 
      classification.needs_hadits
    );

    // 3. Generate reflection
    const reflection = await generateReflection(
      content,
      classification.mood_score,
      classification.themes,
      selectedAyat,
      selectedHadits
    );

    // 4. Save to database
    const { data: entry, error: insertError } = await supabase
      .from('journal_entries')
      .insert({
        user_id: user.id,
        content: content,
        mood_score: classification.mood_score,
        themes: classification.themes,
        ai_reflection: reflection,
        ayat_id: selectedAyat.id,
        hadits_id: selectedHadits?.id || null,
        entry_date: new Date().toISOString().split('T')[0] // current local date
      })
      .select()
      .single();

    if (insertError) {
      console.error("DB Insert Error:", insertError);
      return NextResponse.json({ error: "Failed to save journal entry" }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      entry: entry,
      ayat: selectedAyat,
      hadits: selectedHadits
    });

  } catch (error) {
    console.error("Reflection Generation Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
