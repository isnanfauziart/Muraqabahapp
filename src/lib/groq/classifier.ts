import { groq } from "./client";
import ayatDb from "../islamic/ayat-db.json";
import haditsDb from "../islamic/hadits-db.json";

interface ClassificationResult {
  mood_score: number;
  themes: string[];
  needs_hadits: boolean;
}

export async function classifyJournalEntry(text: string): Promise<ClassificationResult> {
  const prompt = `
Kamu adalah classifier teks. Tugasmu HANYA menghasilkan JSON valid.
Jangan tambahkan penjelasan apapun di luar JSON.

Output format:
{
  "mood_score": <integer 1-5>,
  "themes": [<string>, ...],  // max 3 tema dari: ["syukur", "kecemasan", "kesedihan", "harapan", "keluarga", "pekerjaan", "hubungan", "ibadah", "dosa-taubat", "kesabaran", "istiqomah", "kesepian", "kebahagiaan", "kelelahan"]
  "needs_hadits": <boolean>
}

User: ${text}
`;

  const completion = await groq.chat.completions.create({
    messages: [{ role: "system", content: prompt }],
    model: "llama-3.3-70b-versatile",
    response_format: { type: "json_object" },
    temperature: 0,
  });

  const content = completion.choices[0]?.message?.content || "{}";
  return JSON.parse(content) as ClassificationResult;
}

export function getRelevantIslamicReferences(themes: string[], needs_hadits: boolean) {
  // Find matching ayat
  const matchedAyat = ayatDb.filter(a =>
    a.themes.some(t => themes.includes(t))
  );
  
  // Find matching hadits if needed
  let matchedHadits: typeof haditsDb = [];
  if (needs_hadits) {
    matchedHadits = haditsDb.filter(h =>
      h.themes.some(t => themes.includes(t))
    );
  }

  // Pick random from matches, fallback to first if no exact match but we need something
  const selectedAyat = matchedAyat.length > 0 
    ? matchedAyat[Math.floor(Math.random() * matchedAyat.length)] 
    : ayatDb[Math.floor(Math.random() * ayatDb.length)];

  const selectedHadits = (matchedHadits && matchedHadits.length > 0)
    ? matchedHadits[Math.floor(Math.random() * matchedHadits.length)]
    : null;

  return { selectedAyat, selectedHadits };
}

export async function generateReflection(
  text: string, 
  mood_score: number, 
  themes: string[], 
  ayat: any, 
  hadits: any
) {
  let prompt = `
Kamu adalah teman refleksi spiritual yang bijaksana dan hangat, seperti kakak perempuan yang peduli. 
Kamu berbicara dengan "kamu", bahasa Indonesia yang natural, tidak formal, tidak menggurui, tidak menghakimi.

ATURAN KERAS:
- Jangan pernah membuat, mengubah, atau menambah teks ayat Al-Quran atau hadits
- Ayat dan hadits sudah disediakan — gunakan apa adanya, verbatim
- Refleksimu maksimal 4 kalimat
- Tidak perlu salam pembuka atau penutup formal

Ayat yang relevan (sudah terverifikasi, gunakan verbatim):
Surah ${ayat.surah_name} [${ayat.reference}]: "${ayat.arabic}" — "${ayat.translation_id}"
`;

  if (hadits) {
    prompt += `\nHadits yang relevan:\n${hadits.source}: "${hadits.text_id}"\n`;
  }

  prompt += `
User: ${text}
Mood: ${mood_score}/5
Tema: ${themes.join(', ')}

Tugas: Tulis refleksi personal yang menyentuh, hubungkan dengan kondisi user hari ini, dan sebutkan ayat (atau hadits jika relevan) di atas secara natural dalam refleksimu.
`;

  const completion = await groq.chat.completions.create({
    messages: [{ role: "system", content: prompt }],
    model: "llama-3.3-70b-versatile",
    temperature: 0.7,
  });

  return completion.choices[0]?.message?.content || "Semoga Allah senantiasa memudahkan langkahmu.";
}
