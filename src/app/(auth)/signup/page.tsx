'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { signup } from "../actions";
import { useState } from "react";

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const res = await signup(formData);
    if (res?.error) {
      setError(res.error);
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-[#FAFAF8]">
      <Link href="/" className="mb-8 font-serif text-3xl font-bold text-accent-sage hover:opacity-80">
        Muraqabah
      </Link>
      <Card className="w-full max-w-md border-accent-dust shadow-sm rounded-2xl">
        <CardHeader className="text-center pb-4">
          <CardTitle className="font-serif text-3xl">Mulai Jurnalmu</CardTitle>
          <CardDescription className="text-text-secondary mt-2 text-base">
            Langkah pertama untuk lebih mengenal diri
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-danger/10 text-danger p-3 rounded-md text-sm">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="nama">Nama Panggilan</label>
              <Input id="nama" name="nama" type="text" placeholder="Fulan" required className="bg-[#FAFAF8]" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="email">Email</label>
              <Input id="email" name="email" type="email" placeholder="nama@email.com" required className="bg-[#FAFAF8]" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="password">Password</label>
              <Input id="password" name="password" type="password" required className="bg-[#FAFAF8]" />
            </div>
            <Button type="submit" className="w-full bg-accent-sage hover:bg-accent-sage/90 rounded-full text-md h-12" disabled={loading}>
              {loading ? "Memproses..." : "Daftar Gratis"}
            </Button>
          </form>
          <div className="mt-6 text-center text-sm">
            Sudah punya akun? <Link href="/login" className="text-accent-gold font-medium hover:underline">Masuk</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
