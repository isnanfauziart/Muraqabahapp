'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useRouter } from "next/navigation";
import { saveOnboarding } from "./actions";

const TUJUAN_OPTIONS = [
  "Lebih tenang sehari-hari",
  "Istiqomah dalam ibadah",
  "Mengenal diri sendiri",
  "Lainnya"
];

const AMAL_OPTIONS = [
  { id: "sholat_5_waktu", label: "Sholat 5 waktu", defaultChecked: true },
  { id: "tilawah", label: "Tilawah harian", defaultChecked: false },
  { id: "puasa_sunnah", label: "Puasa sunnah", defaultChecked: false },
  { id: "sedekah", label: "Sedekah", defaultChecked: false },
  { id: "dzikir_pagi_sore", label: "Dzikir pagi & sore", defaultChecked: false },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [tujuan, setTujuan] = useState<string>("");
  const [amalPrefs, setAmalPrefs] = useState<Record<string, boolean>>({
    sholat_5_waktu: true
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleAmalToggle = (id: string, checked: boolean) => {
    setAmalPrefs(prev => ({ ...prev, [id]: checked }));
  };

  const handleFinish = async () => {
    setLoading(true);
    await saveOnboarding({ tujuan, amalPreferences: amalPrefs });
    router.push('/dashboard');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-[#FAFAF8]">
      <Card className="w-full max-w-lg border-accent-dust shadow-sm rounded-2xl p-4 md:p-8">
        
        {step === 1 && (
          <div className="animate-in fade-in zoom-in-95 duration-300">
            <CardHeader className="text-center pb-8">
              <CardTitle className="font-serif text-3xl">Ahlan wa Sahlan!</CardTitle>
              <CardDescription className="text-text-secondary mt-2 text-base">
                Apa yang mendorongmu untuk mulai bermuhasabah?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {TUJUAN_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setTujuan(opt)}
                  className={`w-full p-4 rounded-xl border text-left transition-colors ${
                    tujuan === opt 
                      ? "border-accent-sage bg-accent-sage/10 text-accent-sage font-medium" 
                      : "border-border hover:border-accent-sage/50"
                  }`}
                >
                  {opt}
                </button>
              ))}
              <div className="pt-6">
                <Button 
                  onClick={handleNext} 
                  disabled={!tujuan}
                  className="w-full bg-accent-sage hover:bg-accent-sage/90 rounded-full text-md h-12"
                >
                  Lanjut
                </Button>
              </div>
            </CardContent>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-right-8 duration-300">
             <CardHeader className="text-center pb-8">
              <CardTitle className="font-serif text-3xl">Amal Harian</CardTitle>
              <CardDescription className="text-text-secondary mt-2 text-base">
                Pilih amal yang ingin kamu rutinkan dan pantau setiap hari.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                {AMAL_OPTIONS.map((opt) => (
                  <div key={opt.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-black/5 transition-colors">
                    <Checkbox 
                      id={opt.id} 
                      checked={!!amalPrefs[opt.id]}
                      onCheckedChange={(c) => handleAmalToggle(opt.id, !!c)}
                      className="h-5 w-5 rounded-md border-accent-sage data-[state=checked]:bg-accent-sage data-[state=checked]:text-white"
                    />
                    <label 
                      htmlFor={opt.id} 
                      className="text-base font-medium leading-none cursor-pointer flex-1"
                    >
                      {opt.label}
                    </label>
                  </div>
                ))}
              </div>
              <div className="pt-6 flex gap-3">
                <Button variant="outline" onClick={handleBack} className="rounded-full h-12 px-6">
                  Kembali
                </Button>
                <Button onClick={handleNext} className="flex-1 bg-accent-sage hover:bg-accent-sage/90 rounded-full text-md h-12">
                  Lanjut
                </Button>
              </div>
            </CardContent>
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-right-8 duration-300">
             <CardHeader className="text-center pb-8">
              <CardTitle className="font-serif text-3xl">Bismillah</CardTitle>
              <CardDescription className="text-text-secondary mt-2 text-base">
                Ruang refleksimu sudah siap.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center p-8 bg-accent-sage/10 rounded-2xl mb-8">
                <span className="text-4xl mb-4">✨</span>
                <p className="text-center font-medium text-text-primary">
                  "Barangsiapa yang hari ini lebih baik dari hari kemarin, maka ia adalah orang yang beruntung."
                </p>
              </div>
              <div className="flex gap-3">
                 <Button variant="outline" onClick={handleBack} className="rounded-full h-12 px-6">
                  Kembali
                </Button>
                <Button 
                  onClick={handleFinish} 
                  disabled={loading}
                  className="flex-1 bg-accent-sage hover:bg-accent-sage/90 rounded-full text-md h-12"
                >
                  {loading ? "Menyiapkan..." : "Mulai Jurnal Pertamaku"}
                </Button>
              </div>
            </CardContent>
          </div>
        )}

      </Card>
    </div>
  );
}
