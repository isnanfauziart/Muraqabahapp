import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const dateStr = searchParams.get('date') || new Date().toISOString().split('T')[0];

    let { data: amal, error } = await supabase
      .from('amal_log')
      .select('*')
      .eq('user_id', user.id)
      .eq('log_date', dateStr)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 is not found
      throw error;
    }

    // If not found, return empty state
    if (!amal) {
      amal = {
        log_date: dateStr,
        sholat_subuh: false,
        sholat_dzuhur: false,
        sholat_ashar: false,
        sholat_maghrib: false,
        sholat_isya: false,
        tilawah: false,
        puasa_sunnah: false,
        sedekah: false,
        dzikir_pagi: false,
        dzikir_sore: false,
      };
    }

    return NextResponse.json({ amal });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { log_date, ...amalFields } = body;
    const dateStr = log_date || new Date().toISOString().split('T')[0];

    // Upsert the amal log
    const { data, error } = await supabase
      .from('amal_log')
      .upsert(
        { 
          user_id: user.id, 
          log_date: dateStr, 
          ...amalFields 
        }, 
        { onConflict: 'user_id,log_date' }
      )
      .select()
      .single();

    if (error) {
      throw error;
    }

    return NextResponse.json({ success: true, amal: data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
