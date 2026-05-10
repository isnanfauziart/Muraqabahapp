'use client';

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2 } from "lucide-react";

export default function AmalPage() {
  const [amal, setAmal] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchAmal();
  }, []);

  const fetchAmal = async () => {
    try {
      const res = await fetch('/api/amal');
      const data = await res.json();
      if (data.amal) setAmal(data.amal);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (field: string, checked: boolean) => {
    const newAmal = { ...amal, [field]: checked };
    setAmal(newAmal); // Optimistic update

    setSaving(true);
    try {
      await fetch('/api/amal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [field]: checked })
      });
    } catch (e) {
      console.error(e);
      // Revert on error
      setAmal(amal);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Loader2 className="h-8 w-8 animate-spin text-accent-sage" />
      </div>
    );
  }

  const items = [
    { id: 'sholat_subuh', label: 'Sholat Subuh' },
    { id: 'sholat_dzuhur', label: 'Sholat Dzuhur' },
    { id: 'sholat_ashar', label: 'Sholat Ashar' },
    { id: 'sholat_maghrib', label: 'Sholat Maghrib' },
    { id: 'sholat_isya', label: 'Sholat Isya' },
    { id: 'tilawah', label: 'Tilawah Al-Quran' },
    { id: 'dzikir_pagi', label: 'Dzikir Pagi' },
    { id: 'dzikir_sore', label: 'Dzikir Sore' },
    { id: 'sedekah', label: 'Sedekah' },
    { id: 'puasa_sunnah', label: 'Puasa Sunnah' },
  ];

  return (
    <div className="container mx-auto p-4 md:p-8 max-w-2xl animate-in fade-in duration-500">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-serif font-bold mb-2 text-text-primary">Amal Harian</h1>
          <p className="text-text-secondary">Pantau ibadah harianmu tanpa tekanan.</p>
        </div>
        {saving && <span className="text-sm text-text-secondary animate-pulse">Menyimpan...</span>}
      </div>

      <Card className="border-accent-dust shadow-sm rounded-2xl bg-white">
        <CardHeader className="border-b border-border bg-[#FAFAF8] rounded-t-2xl">
          <CardTitle className="font-serif text-2xl text-accent-sage">
            Checklist Hari Ini
          </CardTitle>
          <CardDescription>
            Tandai ibadah yang sudah kamu selesaikan.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center space-x-3 p-3 rounded-xl hover:bg-black/5 transition-colors">
                <Checkbox 
                  id={item.id} 
                  checked={!!amal?.[item.id]}
                  onCheckedChange={(c) => handleToggle(item.id, !!c)}
                  className="h-6 w-6 rounded-full border-accent-sage data-[state=checked]:bg-accent-sage data-[state=checked]:text-white transition-all"
                />
                <label 
                  htmlFor={item.id} 
                  className={`text-lg cursor-pointer flex-1 transition-colors ${amal?.[item.id] ? 'text-text-secondary line-through' : 'text-text-primary font-medium'}`}
                >
                  {item.label}
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
