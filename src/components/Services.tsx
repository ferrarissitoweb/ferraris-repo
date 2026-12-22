import React from 'react';
import { Disc, Cpu, Flame, CheckCircle2, Check, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/companyData';

interface ServicesProps {
  onNavigate: (sectionId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Disc': return <Disc className="w-8 h-8 text-red-600" />;
      case 'Cpu': return <Cpu className="w-8 h-8 text-amber-600" />;
      case 'Flame': return <Flame className="w-8 h-8 text-orange-600" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-8 h-8 text-emerald-600" />;
      default: return <Disc className="w-8 h-8 text-red-600" />;
    }
  };

  return (
    <section id="servizi" className="py-20 bg-white text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-red-700 mb-2">I Nostri Servizi</h2>
          <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 break-words">
            Soluzioni di Precisione Complete per la Tua Produzione
          </h3>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Dalla lavorazione grezza al pezzo finito e collaudato, garantiamo massima flessibilità e rispetto dei requisiti di progetto.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 hover:border-red-300 hover:shadow-xl transition-all group flex flex-col justify-between min-w-0"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="p-4 rounded-xl bg-white border border-slate-200 group-hover:scale-105 transition-transform shrink-0">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-600 uppercase tracking-wider text-right break-all">
                    {service.id.replace('-', ' ')}
                  </span>
                </div>

                <h4 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 group-hover:text-red-700 transition-colors break-words">
                  {service.title}
                </h4>

                <p className="text-slate-700 text-sm leading-relaxed mb-6">
                  {service.fullDesc}
                </p>

                {/* Key Features List */}
                <div className="space-y-2 mb-8 bg-white p-4 rounded-xl border border-slate-200">
                  <div className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Caratteristiche Principali:</div>
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span className="min-w-0 break-words">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-slate-600">Garanzia di Conformità 100%</span>
                <button
                  onClick={() => onNavigate('contatti')}
                  className="text-xs font-bold text-red-700 hover:text-red-800 flex items-center gap-1 group/btn"
                >
                  <span>Richiedi info servizio</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
