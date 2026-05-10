import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#1C1E1A] text-[#FAFAF8] mt-auto py-16 rounded-t-[4rem]">
      <div className="container mx-auto px-6 lg:px-12 flex flex-col items-center">
        <div className="grid md:grid-cols-3 gap-12 w-full mb-16">
          <div className="flex flex-col items-start gap-2">
            <span className="font-serif text-3xl font-bold tracking-tight">Muraqabah</span>
            <p className="text-sm text-[#FAFAF8]/60 max-w-xs mt-2 leading-relaxed">
              Sebuah tempat yang tenang untuk merefleksikan hari, mengingat tujuan, dan memperbaiki diri.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-lg text-accent-sage">Eksplorasi</h4>
            <Link href="/about" className="text-sm text-[#FAFAF8]/60 hover:text-accent-sage transition-colors">Tentang Muraqabah</Link>
            <Link href="/pricing" className="text-sm text-[#FAFAF8]/60 hover:text-accent-sage transition-colors">Harga & Dukungan</Link>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-lg text-accent-sage">Legal</h4>
            <Link href="/privacy" className="text-sm text-[#FAFAF8]/60 hover:text-accent-sage transition-colors">Privasi</Link>
            <Link href="/terms" className="text-sm text-[#FAFAF8]/60 hover:text-accent-sage transition-colors">Ketentuan</Link>
          </div>
        </div>
        <div className="w-full border-t border-[#FAFAF8]/10 pt-8 flex flex-col items-center gap-4">
          <span className="font-arabic text-3xl text-accent-gold/80" dir="rtl">بسم الله الرحمن الرحيم</span>
          <p className="text-xs text-[#FAFAF8]/40 tracking-wider uppercase mt-4">
            &copy; {new Date().getFullYear()} Muraqabah. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
