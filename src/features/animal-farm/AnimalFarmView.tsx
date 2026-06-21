import React from 'react';
import { motion } from 'framer-motion';
import { animalFarmData } from './AnimalFarmData';
import ArtifactRenderer from '../../components/artifacts/ArtifactRenderer';
import { Book, Users, ScrollText, Info } from 'lucide-react';

const AnimalFarmView: React.FC = () => {
  const markdownContent = `
# ${animalFarmData.title}
## ${animalFarmData.author}

> ${animalFarmData.summary}

---

### 📜 Yedi Emir (The Seven Commandments)

| No | Orijinal | Türkçe Çeviri |
|:---:|:---|:---|
${animalFarmData.sevenCommandments.map((c, i) => `| ${i + 1} | *${c.original}* | **${c.translated}** |`).join('\n')}

---

### 👥 Karakterler ve Alegori

${animalFarmData.characters.map(c => `- **${c.name}**: ${c.description} (Alegori: *${c.allegory}*)`).join('\n')}

---

### 💡 Temalar

${animalFarmData.themes.map(t => `- ${t}`).join('\n')}

---

### 🏁 Sonuç

"Bütün hayvanlar eşittir ama bazı hayvanlar diğerlerinden daha eşittir."
Bu cümle, devrimin nasıl yozlaştığının ve yeni bir tiranlığın nasıl doğduğunun en acı özetidir.
  `;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-full w-full flex flex-col gap-6"
    >
      <div className="flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-500/20 rounded-lg border border-cyan-500/30">
            <Book className="text-cyan-400" size={20} />
          </div>
          <div>
            <h1 className="text-2xl font-mono font-bold text-gradient uppercase tracking-tighter">
              Project_Hayvan_Ciftligi
            </h1>
            <p className="text-[10px] text-gray-500 font-mono">STATUS: ARCHIVED_LITERATURE // ALEGORY_V1.0</p>
          </div>
        </div>

        <div className="flex gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                <Users size={14} className="text-violet-400" />
                <span className="text-[10px] font-mono text-gray-400">5_DOMINANT_SPECIES</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                <ScrollText size={14} className="text-pink-400" />
                <span className="text-[10px] font-mono text-gray-400">7_COMMANDMENTS_ACTIVE</span>
            </div>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <ArtifactRenderer content={markdownContent} />
      </div>

      <div className="grid grid-cols-3 gap-4 h-32">
          <div className="glass-panel p-4 rounded-xl border border-white/5 flex flex-col justify-between group hover:border-cyan-500/30 transition-colors">
              <div className="flex justify-between items-start">
                  <Info size={16} className="text-cyan-400" />
                  <span className="text-[10px] font-mono text-gray-600">SYS_ANALYSIS</span>
              </div>
              <p className="text-[10px] text-gray-400 font-mono">Alegorik anlatım düzeyi %98.2 doğrulukla doğrulandı.</p>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-white/5 flex flex-col justify-between group hover:border-violet-500/30 transition-colors">
              <div className="flex justify-between items-start">
                  <Book size={16} className="text-violet-400" />
                  <span className="text-[10px] font-mono text-gray-600">DATA_SOURCE</span>
              </div>
              <p className="text-[10px] text-gray-400 font-mono">Kaynak: 1945 Secker & Warburg İlk Baskı.</p>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-white/5 flex flex-col justify-between group hover:border-pink-500/30 transition-colors">
              <div className="flex justify-between items-start">
                  <Users size={16} className="text-pink-400" />
                  <span className="text-[10px] font-mono text-gray-600">POPULATION</span>
              </div>
              <p className="text-[10px] text-gray-400 font-mono">Çiftlik popülasyonu: 100+ (Dinamik sınıf yapısı).</p>
          </div>
      </div>
    </motion.div>
  );
};

export default AnimalFarmView;
