import React from 'react';
import { Mail, Phone, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export const Contact: React.FC = () => {
  return (
    <section id="contatti" className="py-20 bg-slate-50 text-slate-900 relative border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        <div className="mb-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-red-700 mb-2">Contatti</h2>
          <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 break-words">
            Richiedi la Vostra Prima Offerta o Collaborazione
          </h3>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Siamo a completa disposizione per esaminare i vostri disegni tecnici e proporvi soluzioni tempestive.
          </p>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-lg space-y-8">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {/* Email */}
            <div className="flex items-start gap-4 min-w-0">
              <div className="p-3 rounded-xl bg-red-50 text-red-700 border border-red-100 shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h5 className="text-xs font-bold text-slate-600 uppercase tracking-wider">Email Diretta</h5>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-slate-900 hover:text-red-700 text-base sm:text-lg font-mono font-bold block transition-colors mt-1 break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4 min-w-0">
              <div className="p-3 rounded-xl bg-red-50 text-red-700 border border-red-100 shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h5 className="text-xs font-bold text-slate-600 uppercase tracking-wider">Telefono</h5>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="text-slate-900 hover:text-red-700 text-base sm:text-lg font-mono font-bold block transition-colors mt-1"
                >
                  {COMPANY_INFO.phone}
                </a>
                <span className="text-xs text-slate-600">Referente: {COMPANY_INFO.owner}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-center items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-slate-700">
              <Clock className="w-5 h-5 text-amber-600 shrink-0" />
              <span>Risposta rapida entro 24-48 ore</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-700">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Analisi tecnica e preventivo gratuito</span>
            </div>
          </div>

          <div className="pt-4">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center justify-center gap-3 max-w-full px-5 sm:px-8 py-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold text-base sm:text-lg shadow-lg shadow-red-900/20 transition-all text-center break-words"
            >
              <Mail className="w-5 h-5 shrink-0" />
              Invia una Email per una Richiesta
            </a>
          </div>

        </div>

        <div className="mt-8 text-slate-600 text-xs px-2">
          <p className="flex items-center justify-center gap-2 break-words">
            <MapPin className="w-4 h-4 shrink-0" />
            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-700 underline underline-offset-2 transition-colors"
            >
              {COMPANY_INFO.address}, {COMPANY_INFO.postalCode} {COMPANY_INFO.city} ({COMPANY_INFO.province})
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};
