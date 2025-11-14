import { GoogleGenAI } from "@google/genai";
import type { CityVote, CurrentCityInfo, Prediction, UserSubmission } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export async function findCurrentCityWithGrounding(): Promise<CurrentCityInfo> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Using Google Search, find news reports, social media posts, or other media about the first major public altercation or fight that occurred in Turkey during the most recent Ramadan period. Identify the city where it happened and provide a one-sentence summary. If no specific incident is found, state that.",
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text.trim();
    
    let city = "Bulunamadı";
    let summary = text;
    
    const cityMatch = text.match(/city was determined to be (\w+)|in the city of (\w+)|occurred in (\w+)/i);
    if (cityMatch) {
      city = cityMatch[1] || cityMatch[2] || cityMatch[3];
    }
    
    if (text.toLowerCase().includes("no specific incident found") || text.toLowerCase().includes("could not determine")) {
        summary = "En son Ramazan ayı için halka açık kaynaklardan kesin bir bilgi bulunamadı.";
        city = "Belirlenemedi";
    }

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .map((chunk: any) => chunk.web)
      .filter(Boolean)
      .map((web: any) => ({ uri: web.uri, title: web.title }))
      .filter((source: any, index: number, self: any[]) => 
        index === self.findIndex((s) => s.uri === source.uri)
      );

    return { city, summary, sources };
  } catch (error) {
    console.error("Error fetching current city data:", error);
    throw new Error("Bilgi alınamadı. API kullanılamıyor olabilir veya istek engellenmiş olabilir.");
  }
}

export async function predictNextCity(voteData: CityVote[], userSubmissions: UserSubmission[]): Promise<Prediction> {
    try {
        const voteTally = voteData
            .filter(city => city.votes > 0)
            .sort((a, b) => b.votes - a.votes)
            .map(city => `${city.name}: ${city.votes} oy`)
            .join(', ');

        const historicalDataSummary = userSubmissions.reduce((acc, submission) => {
            if (!acc[submission.year]) {
                acc[submission.year] = {};
            }
            if (!acc[submission.year][submission.city]) {
                acc[submission.year][submission.city] = 0;
            }
            acc[submission.year][submission.city]++;
            return acc;
        }, {} as Record<number, Record<string, number>>);

        const historicalDataString = Object.entries(historicalDataSummary)
            .sort(([yearA], [yearB]) => parseInt(yearB) - parseInt(yearA))
            .map(([year, cities]) => {
                const cityReports = Object.entries(cities)
                    .map(([city, count]) => `${city} (${count} rapor)`)
                    .join(', ');
                return `- ${year}: ${cityReports}`;
            })
            .join('\n');

        const prompt = `Sen sosyolojik bir tahmin modelisin. Aşağıdaki geçmiş verilere, kullanıcı bildirimlerine ve mevcut anket verilerine dayanarak, Türkiye'de bir sonraki Ramazan ayında ilk halka açık olayın yaşanma olasılığının en yüksek olduğu şehri tahmin et.

Kullanıcı Tarafından Bildirilen Geçmiş Veriler:
${historicalDataString || "Kullanıcı verisi yok."}

Gelecek Yıl İçin Mevcut Kullanıcı Anketi:
${voteTally || "Anket verisi yok."}

Tüm bu verileri analiz et ve tahminini aşağıdaki formatta sun:
Şehir: [Şehir Adı]
Gerekçe: [Seçiminiz için kısa, tek cümlelik bir gerekçe]
`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: prompt,
        });

        const text = response.text.trim();
        const cityMatch = text.match(/Şehir: (.*)/);
        const justificationMatch = text.match(/Gerekçe: (.*)/);

        if (!cityMatch || !justificationMatch) {
            return { city: "Tahmin Hatası", justification: "Model geçerli bir formatta yanıt vermedi. Lütfen tekrar deneyin." };
        }

        return {
            city: cityMatch[1].trim(),
            justification: justificationMatch[1].trim()
        };
    } catch (error) {
        console.error("Error fetching prediction:", error);
        throw new Error("Modelden tahmin alınamadı. Lütfen API anahtarınızı ve bağlantınızı kontrol edin.");
    }
}
