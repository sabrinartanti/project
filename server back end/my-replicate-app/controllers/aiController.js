// controllers/aiController.js
const Replicate = require('replicate');
require('dotenv').config();

// Inisialisasi Replicate API
const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

const MODEL = "ibm-granite/granite-3.3-8b-instruct";

// 🔹 1. Generate Deskripsi Proyek
exports.generateDescription = async (req, res) => {
  try {
    const { title, client } = req.body;
    if (!title) return res.status(400).json({ message: 'Judul dibutuhkan' });

    const prompt = `Buatkan deskripsi proyek singkat (sekitar 20–30 kata) untuk proyek freelance dengan judul "${title}" untuk klien bernama "${client}". Jelaskan tujuan utamanya.`;

    const output = await replicate.run(MODEL, {
      input: { prompt, max_new_tokens: 100 },
    });

    res.status(200).json({ description: output.join('') });
  } catch (error) {
    console.error('generateDescription error:', error);
    res.status(500).json({ message: 'AI Error', error });
  }
};

// 🔹 2. Analisis Risiko Proyek
exports.analyzeRisk = async (req, res) => {
  try {
    const { title, progress, deadline, description } = req.body;
    const prompt = `
Analisis risiko proyek freelance berikut:
- Judul: "${title}"
- Progress: ${progress}%
- Deadline: ${deadline}
- Deskripsi: "${description}"
Identifikasi 2 risiko utama. 
Berikan hasil dalam format JSON array of objects: [{"level":"high/medium/low","title":"...","description":"..."}]
`;

    const output = await replicate.run(MODEL, {
      input: { prompt, max_new_tokens: 250 },
    });

    const text = output.join('');
    const jsonString = text.match(/\[.*\]/s)?.[0];
    const risks = jsonString ? JSON.parse(jsonString) : [{ level: 'unknown', title: 'Gagal parsing', description: text }];

    res.status(200).json({ risks });
  } catch (error) {
    console.error('analyzeRisk error:', error);
    res.status(500).json({ message: 'AI Error', error });
  }
};

// 🔹 3. Insight Keuangan
exports.getFinancialInsight = async (req, res) => {
  try {
    const { transactions } = req.body;
    const prompt = `Saya seorang freelancer. Berikut data transaksi saya: ${JSON.stringify(
      transactions
    )}. 
Buat 3 insight finansial singkat dan actionable dalam format JSON array of objects:
[{"icon":"line-chart/dollar-circle/check-shield","text":"..."}]`;

    const output = await replicate.run(MODEL, {
      input: { prompt, max_new_tokens: 300 },
    });

    const text = output.join('');
    const jsonString = text.match(/\[.*\]/s)?.[0];
    const insights = jsonString ? JSON.parse(jsonString) : [{ icon: 'alert-triangle', text: text }];

    res.status(200).json({ insights });
  } catch (error) {
    console.error('getFinancialInsight error:', error);
    res.status(500).json({ message: 'AI Error', error });
  }
};

// 🔹 4. Laporan Naratif
exports.generateNarrativeReport = async (req, res) => {
  try {
    const reportData = req.body;
    const prompt = `
Anda adalah konsultan bisnis freelance. Berdasarkan data JSON berikut:
${JSON.stringify(reportData, null, 2)}

Buat laporan naratif singkat (4–5 paragraf) dalam format HTML.
Analisis performa keuangan & produktivitas. 
Tambahkan kesimpulan dan 2–3 rekomendasi.
Gunakan tag <h4>, <p>, <ul>, <li>, dan <strong> untuk formatnya.
`;

    const output = await replicate.run(MODEL, {
      input: { prompt, max_new_tokens: 500 },
    });

    res.status(200).json({ narrative: output.join('') });
  } catch (error) {
    console.error('generateNarrativeReport error:', error);
    res.status(500).json({ message: 'AI Error', error });
  }
};

// 🔹 5. Strategi Keuangan
exports.getFinancialStrategy = async (req, res) => {
  try {
    const { financials, projects } = req.body;
    const prompt = `
Saya seorang freelancer. 
Target Bulanan: $${financials.monthlyTarget}
Pendapatan Saat Ini: $${financials.currentRevenue}
Proyek paling mendesak: "${projects?.[0]?.title || 'Tidak diketahui'}".
Berikan 2–3 langkah strategi konkret dalam format HTML (<ul><li>...</li></ul>) untuk membantu mencapai target.
`;

    const output = await replicate.run(MODEL, { input: { prompt, max_new_tokens: 400 } });

    res.status(200).json({ strategy: output.join('') });
  } catch (error) {
    console.error('getFinancialStrategy error:', error);
    res.status(500).json({ message: 'AI Error', error });
  }
};

// 🔹 6. Analisis Peluang
exports.getOpportunityAnalysis = async (req, res) => {
  try {
    const { opportunity, userProfile } = req.body;
    const prompt = `
Analisis peluang kerja freelance berikut:
"${opportunity.title}" di ${opportunity.company}.
Profil saya: ${userProfile.specialization}.
Berikan 2 kelebihan dan 1 kelemahan dalam format HTML (<ul><li>...</li></ul>).
`;

    const output = await replicate.run(MODEL, { input: { prompt, max_new_tokens: 300 } });

    res.status(200).json({ analysis: output.join('') });
  } catch (error) {
    console.error('getOpportunityAnalysis error:', error);
    res.status(500).json({ message: 'AI Error', error });
  }
};

// 🔹 7. Chat Asisten AI
exports.handleChat = async (req, res) => {
  try {
    const { message, financialData } = req.body;
    const prompt = `
Sebagai asisten AI freelance, jawab pertanyaan berikut: "${message}".
Konteks: pendapatan bulan ini $${financialData.currentRevenue}.
Jawaban harus singkat, jelas, dan profesional.
`;

    const output = await replicate.run(MODEL, { input: { prompt, max_new_tokens: 250 } });
    res.status(200).json({ reply: output.join('') });
  } catch (error) {
    console.error('handleChat error:', error);
    res.status(500).json({ message: 'AI Error', error });
  }
};