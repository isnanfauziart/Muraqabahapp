'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function JurnalPage() {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [reflectionData, setReflectionData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    setError(null);
    setReflectionData(null);

    try {
      const res = await fetch("/api/ai/reflect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal memproses jurnal");

      setReflectionData(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8 max-w-3xl animate-in fade-in duration-500">
      <h1 className="text-4xl font-serif font-bold mb-2 text-text-primary">Jurnal Hari Ini</h1>
      <p className="text-text-secondary mb-8">Tuliskan apa yang ada di pikiran dan hatimu hari ini.</p>

      {!reflectionData ? (
        <Card className="border-accent-dust shadow-sm rounded-2xl bg-white">
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-danger/10 text-danger p-3 rounded-md text-sm">
                  {error}
                </div>
              )}
              <Textarea 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Hari ini aku merasa..." 
                className="min-h-[200px] text-lg bg-[#FAFAF8] border-0 focus-visible:ring-1 focus-visible:ring-accent-sage resize-y"
                maxLength={1000}
                disabled={loading}
              />
              <div className="flex justify-between items-center text-sm text-text-secondary px-2">
                <span>Maksimal 1000 karakter</span>
                <span>{content.length}/1000</span>
              </div>
              <Button 
                type="submit" 
                className="w-full bg-accent-sage hover:bg-accent-sage/90 rounded-full h-12 text-md mt-4"
                disabled={loading || !content.trim()}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sedang merenung...
                  </>
                ) : (
                  "Kirim & Minta Refleksi"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          <Card className="border-accent-dust shadow-sm rounded-2xl bg-white">
            <CardHeader>
              <CardTitle className="font-serif text-2xl text-accent-sage">Refleksi Untukmu</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-text-primary leading-relaxed text-lg italic bg-accent-sage/5 p-6 rounded-xl">
                "{reflectionData.entry.ai_reflection}"
              </p>
              
              <div className="bg-[#FAFAF8] border border-border p-6 rounded-xl space-y-4">
                <div className="text-right">
                  <p className="font-arabic text-2xl text-text-primary leading-loose" dir="rtl">
                    {reflectionData.ayat.arabic}
                  </p>
                </div>
                <div>
                  <p className="text-text-secondary italic text-sm mb-2">
                    "{reflectionData.ayat.translation_id}"
                  </p>
                  <p className="text-xs font-bold text-accent-gold uppercase tracking-wider">
                    {reflectionData.ayat.source} — {reflectionData.ayat.surah_name} [{reflectionData.ayat.reference}]
                  </p>
                </div>
              </div>

              {reflectionData.hadits && (
                 <div className="bg-[#FAFAF8] border border-border p-6 rounded-xl space-y-4">
                 {reflectionData.hadits.arabic && (
                   <div className="text-right">
                     <p className="font-arabic text-2xl text-text-primary leading-loose" dir="rtl">
                       {reflectionData.hadits.arabic}
                     </p>
                   </div>
                 )}
                 <div>
                   <p className="text-text-secondary italic text-sm mb-2">
                     "{reflectionData.hadits.text_id}"
                   </p>
                   <p className="text-xs font-bold text-accent-gold uppercase tracking-wider">
                     {reflectionData.hadits.source}
                   </p>
                 </div>
               </div>
              )}

              <div className="pt-4 flex justify-end">
                <Button onClick={() => window.location.href = '/dashboard'} variant="outline" className="rounded-full">
                  Kembali ke Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
