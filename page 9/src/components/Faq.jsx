import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {q:'What can I do in the studio demo?',a:'Choose a preset model, adjust the finish and lighting, switch to wireframe and export a GLB. The demo runs locally in your browser.'},
    {q:'How do I open a downloaded model?',a:'Import the GLB into a glTF 2.0 viewer or Blender. The JSON and TXT downloads contain settings or model information only.'},
    {q:'How do I control a model?',a:'Drag horizontally to rotate or focus the model and use the arrow keys. The main viewers also support zoom with the plus and minus buttons or keys.'},
    {q:'Why do I see a still image?',a:'Interactive previews require WebGL. If it is unavailable, the demo displays a static image.'},
    {q:'Does choosing a plan start a trial?',a:'The pricing cards are examples. All previews open the same demo. There is no account, billing or cloud generation.'}
  ];

  return (
    <section id="faq" className="py-20 relative bg-[#050811]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center">
          <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30">
            Frequently Asked Questions
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading">
            Got Questions? We Have Answers.
          </h2>
        </div>

        {/* Accordion List */}
        <div className="mt-12 space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;

            return (
              <div
                key={idx} data-question
                className="glass-cyber rounded-2xl border border-slate-800 overflow-hidden transition-all duration-200"
              >
                <button
                  aria-expanded={isOpen} aria-controls={`answer-${idx}`} onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-bold text-base text-white font-heading flex items-center space-x-3">
                    <HelpCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-emerald-400' : ''}`} />
                </button>

                <div hidden={!isOpen} id={`answer-${idx}`} className="px-6 pb-6 pt-1 text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 font-light">
                    {faq.a}
                  </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
