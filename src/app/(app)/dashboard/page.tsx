'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PenLine, CheckCircle2 } from "lucide-react";

export default function DashboardPage() {
  const currentDate = new Date().toLocaleDateString('id-ID', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="container mx-auto p-4 md:p-8 max-w-4xl animate-in fade-in duration-500">
      <div className="mb-10">
        <h1 className="text-4xl font-serif font-bold mb-2 text-text-primary">Assalamu'alaikum</h1>
        <p className="text-text-secondary">{currentDate}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Jurnal Card */}
        <Card className="border-accent-dust shadow-sm rounded-2xl bg-white hover:border-accent-sage/50 transition-colors group">
          <CardHeader>
            <CardTitle className="font-serif text-2xl text-text-primary flex items-center gap-2">
              <PenLine className="h-6 w-6 text-accent-sage" />
              Jurnal Hari Ini
            </CardTitle>
            <CardDescription>Bagaimana perasaanmu hari ini?</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-text-secondary mb-6 line-clamp-2">
              Luangkan waktu sejenak untuk menulis dan mendapatkan refleksi yang menenangkan hati.
            </p>
            <Link href="/jurnal">
              <Button className="w-full bg-accent-sage hover:bg-accent-sage/90 rounded-full h-12 text-md">
                Tulis Jurnal
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Amal Tracker Card */}
        <Card className="border-accent-dust shadow-sm rounded-2xl bg-[#FAFAF8] hover:border-accent-sage/50 transition-colors">
          <CardHeader>
            <CardTitle className="font-serif text-2xl text-text-primary flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6 text-accent-sage" />
              Amal Harian
            </CardTitle>
            <CardDescription>Pantau ibadah rutinmu</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-white rounded-xl p-4 border border-border mb-6">
              <div className="flex justify-between items-center text-sm mb-2">
                <span className="text-text-secondary">Progress Hari Ini</span>
              </div>
              <div className="w-full bg-black/5 rounded-full h-2">
                <div className="bg-accent-sage h-2 rounded-full w-1/3"></div>
              </div>
            </div>
            <Link href="/amal">
              <Button variant="outline" className="w-full rounded-full h-12 text-md border-accent-dust text-text-primary hover:bg-white hover:text-accent-sage">
                Cek Checklist Amal
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12 bg-accent-sage/10 rounded-2xl p-6 text-center border border-accent-sage/20">
        <p className="font-serif text-xl italic text-text-primary">
          "Demi masa. Sesungguhnya manusia itu benar-benar dalam kerugian, kecuali orang-orang yang beriman dan mengerjakan amal saleh dan nasehat menasehati supaya mentaati kebenaran dan nasehat menasehati supaya menetapi kesabaran."
        </p>
        <p className="mt-4 text-sm font-bold text-accent-gold tracking-wider">QS. AL-'ASR: 1-3</p>
      </div>
    </div>
  );
}
