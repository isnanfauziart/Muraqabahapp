'use server'

import { createClient } from '@/lib/supabase/server'

export async function saveOnboarding(data: { tujuan: string, amalPreferences: Record<string, boolean> }) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: "Not logged in" }

  const { error } = await supabase
    .from('profiles')
    .update({ 
      tujuan: data.tujuan,
      amal_preferences: data.amalPreferences 
    })
    .eq('id', user.id)

  if (error) {
    console.error("Error saving onboarding:", error)
    return { error: error.message }
  }

  return { success: true }
}
