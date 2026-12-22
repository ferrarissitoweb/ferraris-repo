import React from 'react';
import { ShieldCheck, Target, History, Users, Layers } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="chi-siamo" className="py-20 bg-slate-50 text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-red-700 mb-2">Chi Siamo</h2>
          <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 break-words">
            Esperienza, Precisione e Affidabilità nelle Lavorazioni di Precisione
          </h3>
          <p className="mt-4 text-slate-700 text-base sm:text-lg">
            Un punto di riferimento tecnico per l'industria delle lavorazioni da oltre un quarto di secolo.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left: Presentation & Story */}
          <div className="lg:col-span-7 space-y-6 min-w-0">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-lg relative">
              <div className="inline-block mb-4 sm:absolute sm:top-0 sm:right-0 sm:transform sm:translate-x-2 sm:-translate-y-2 bg-red-600 text-white font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                30+ Anni sul campo
              </div>

              <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <History className="w-5 h-5 text-red-600 shrink-0" />
                <span>La Nostra Storia &amp; Missione</span>
              </h4>

              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                La <strong className="text-slate-900">FERRARIS MECCANICA S.a.s.</strong> ha maturato un'esperienza di oltre 30 anni, con una forte specializzazione nella produzione di componenti critici per il settore <strong className="text-red-700 font-semibold">metalmeccanico</strong>.
              </p>

              <p className="text-slate-700 leading-relaxed text-sm sm:text-base mt-4">
                Lavoriamo quotidianamente con attrezzature complesse per risolvere le sfide produttive dei nostri clienti.
                Che si tratti di grandi quantità programmate, di piccole serie o di singoli pezzi prototipo, mettiamo a disposizione un'organizzazione snella, efficiente e altamente qualificata.
              </p>

              {/* Quote / Direction Note */}
              <div className="mt-6 pt-6 bg-red-50 p-4 rounded-xl border border-red-100 border-l-4 border-l-red-600">
                <blockquote className="text-slate-800 italic text-sm">
                  "Nel contesto produttivo attuale, la chiave del successo è la collaborazione stretta tra fornitore e cliente finale per soddisfare tempestivamente le caratteristiche ed i tempi richiesti. Il nostro obiettivo constante è guidarvi dal disegno alla fornitura completa nei tempi stabiliti."
                </blockquote>
                <div className="mt-3 text-right">
                  <span className="text-slate-900 font-bold text-sm block">Paolo Ferraris</span>
                  <span className="text-xs text-red-700 uppercase tracking-wider">Direzione Tecnica • Ferraris Meccanica</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Key Strengths Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">

            <div className="p-5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all flex items-start gap-4">
              <div className="p-3 rounded-lg bg-red-50 text-red-700 border border-red-100 shrink-0">
                <Target className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h5 className="font-bold text-slate-900 text-base">Flessibilità Produttiva</h5>
                <p className="text-slate-600 text-xs mt-1">
                  Capacità di passare da prototipi singoli a lotti di produzione programmata senza perdere efficienza.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all flex items-start gap-4">
              <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h5 className="font-bold text-slate-900 text-base">Competenze Settore Metalmeccanico</h5>
                <p className="text-slate-600 text-xs mt-1">
                  Profonda conoscenza dei materiali critici, delle tolleranze di tenuta e dei capitolati di settore.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all flex items-start gap-4">
              <div className="p-3 rounded-lg bg-blue-50 text-blue-700 border border-blue-100 shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h5 className="font-bold text-slate-900 text-base">Fornitura Completa</h5>
                <p className="text-slate-600 text-xs mt-1">
                  Gestione integrata: dal disegno tecnico al pezzo lavorato, collaudato e pronto per il montaggio.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all flex items-start gap-4">
              <div className="p-3 rounded-lg bg-amber-50 text-amber-700 border border-amber-100 shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h5 className="font-bold text-slate-900 text-base">Relazione Diretta</h5>
                <p className="text-slate-600 text-xs mt-1">
                  Contatto costante con la direzione tecnica per risolvere tempestivamente ogni problematica.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
