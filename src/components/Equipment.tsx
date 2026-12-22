import React from 'react';
import { Cpu, Gauge, Wrench, CheckCircle, ShieldAlert } from 'lucide-react';
import { MACHINERY } from '../data/companyData';

export const Equipment: React.FC = () => {
  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'Tornitura':
        return <span className="px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-semibold">Tornitura CNC</span>;
      case 'Fresatura/Centri di Lavoro':
        return <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-semibold">Centri di Lavoro Orizzontali</span>;
      case 'Controllo Qualità':
        return <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">Sala Metrologica</span>;
      default:
        return <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold">Attrezzatura Ausiliaria</span>;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Tornitura': return <Gauge className="w-6 h-6 text-red-600" />;
      case 'Fresatura/Centri di Lavoro': return <Cpu className="w-6 h-6 text-amber-600" />;
      case 'Controllo Qualità': return <ShieldAlert className="w-6 h-6 text-emerald-600" />;
      default: return <Wrench className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="parco-macchine" className="py-20 bg-slate-50 text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-red-700 mb-2">Tecnologia &amp; Capacità</h2>
          <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 break-words">
            Alcune Nostre Attrezzature a Vostra Disposizione
          </h3>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Investiamo costantemente in tecnologia, utensileria ad alte prestazioni e strumenti di collaudo avanzati.
          </p>
        </div>

        {/* Machinery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MACHINERY.map((machine) => (
            <div
              key={machine.id}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 hover:border-slate-300 shadow-md hover:shadow-lg transition-all flex flex-col justify-between min-w-0"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 shrink-0">
                    {getCategoryIcon(machine.category)}
                  </div>
                  {getCategoryBadge(machine.category)}
                </div>

                <h4 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 break-words">
                  {machine.name}
                </h4>

                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  {machine.description}
                </p>

                {/* Technical Specifications List */}
                <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-200 space-y-2.5">
                  <div className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 border-b border-slate-200 pb-2">
                    Specifiche Tecniche Principali:
                  </div>
                  {machine.specs.map((spec, index) => (
                    <div key={index} className="flex items-start gap-2.5 text-xs text-slate-700 font-mono">
                      <CheckCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span className="min-w-0 break-words">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span>Stato: <strong className="text-emerald-700">Operativo &amp; Manutenuto</strong></span>
                <span className="font-mono text-[11px] text-slate-600">PRADALUNGA (BG)</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
