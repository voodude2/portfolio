import Viewport from './Viewport';
import saveFile from '../saveFile';
import React, { useState } from 'react';
import { Box, Sparkles, Sliders, Activity, Download, RefreshCw, Layers, Eye, Cpu, Zap, Check, Play, Settings } from 'lucide-react';

export default function StudioPlayground() {
  const [activeTab, setActiveTab] = useState('generator');
  
  // Generator State
  const [selectedPrompt, setSelectedPrompt] = useState('Cyberpunk Hoverbike');
  const [detail, setDetail] = useState(2);
  const [stats,setStats] = useState({});
  const [shaderPreset, setShaderPreset] = useState('Metallic Chrome');
  const [wireframeMode, setWireframeMode] = useState(false);

  const [exportedFormat, setExportedFormat] = useState(null);

  // Material Shader State
  const [metallic, setMetallic] = useState(0.85);
  const [roughness, setRoughness] = useState(0.15);
  const [emissive, setEmissive] = useState(0.60);
  const [glowColor, setGlowColor] = useState('emerald');

  const prompts = [
    'Cyberpunk Hoverbike',
    'Bio-Luminescent Mech',
    'Luxury Futuristic Chair',
    'Sci-Fi Quantum Helmet'
  ];

  const kind = ['bike','mech','chair','helmet'][prompts.indexOf(selectedPrompt)];
  const preview = <Viewport kind={kind} detail={detail} finish={shaderPreset} wire={wireframeMode}
      metal={metallic} rough={roughness} hue={glowColor} power={emissive} onStats={setStats}/>;

  const handleExport = (format) => {
    const settings = {selectedPrompt, detail, ...stats, shaderPreset, wireframeMode, metallic, roughness, emissive, glowColor};
    saveFile('studio-preset',settings,format);
    setExportedFormat(format);
    setTimeout(() => setExportedFormat(null), 2500);
  };

  return (
    <section id="playground" className="py-20 relative bg-[#050811]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30">
            Interactive studio demo
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading">
            Explore the 3D studio
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Choose a sample scene, adjust the shader and save your settings as a preset.
          </p>
        </div>

        {/* Main Studio Glass Container */}
        <div className="mt-12 glass-cyber rounded-3xl border border-emerald-500/20 shadow-2xl overflow-hidden">
          
          {/* Studio Navigation Top Bar */}
          <div className="bg-slate-950/90 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            
            {/* Tab Controls */}
            <div className="studio-tabs flex flex-wrap gap-2 items-center bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
              <button
                aria-pressed={activeTab==='generator'} onClick={() => setActiveTab('generator')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'generator'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Box className="w-4 h-4" />
                <span>Model studio</span>
              </button>

              <button
                aria-pressed={activeTab==='materials'} onClick={() => setActiveTab('materials')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'materials'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sliders className="w-4 h-4" />
                <span>PBR Shader & Lighting</span>
              </button>

              <button
                aria-pressed={activeTab==='telemetry'} onClick={() => setActiveTab('telemetry')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'telemetry'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Activity className="w-4 h-4" />
                <span>Mesh details</span>
              </button>
            </div>

            {/* Quick Wireframe Toggle */}
            <button
              aria-pressed={wireframeMode} onClick={() => setWireframeMode(!wireframeMode)}
              className={`inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                wireframeMode
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>Wireframe: {wireframeMode ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          {/* TAB 1: 3D MESH SYNTHESIZER */}
          {activeTab === 'generator' && (
            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Controls Form (Left) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Prompt Presets */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Select a model
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {prompts.map(prompt => (
                      <button
                        key={prompt} aria-pressed={selectedPrompt===prompt}
                        onClick={() => setSelectedPrompt(prompt)}
                        className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left transition-all border ${
                          selectedPrompt === prompt
                            ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/50 shadow-sm'
                            : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex justify-between text-xs text-slate-300" htmlFor="mesh-detail">Geometry detail <span className="text-emerald-300">{stats.triangles?.toLocaleString()} triangles</span></label>
                  <input id="mesh-detail" className="w-full accent-emerald-400" type="range" min="1" max="4" value={detail} onChange={e=>setDetail(+e.target.value)}/>
                  <div className="flex justify-between text-xs text-slate-400"><span>Low poly</span><span>High detail</span></div>
                </div>
                {/* Shader Preset */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Surface Material Finish:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Metallic Chrome', 'Carbon Fiber', 'Holographic Neon', 'Organic Obsidian'].map(shader => (
                      <button
                        key={shader} aria-pressed={shaderPreset===shader}
                        onClick={() => { setShaderPreset(shader); }}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold text-left border ${
                          shaderPreset === shader
                            ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                            : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {shader}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Viewport & Export Box (Right) */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="relative flex-1 min-h-[320px] rounded-2xl bg-gradient-to-b from-[#090e1f] to-[#04060d] border border-slate-800 p-6 flex flex-col justify-between overflow-hidden">
                  
                  {/* Canvas Grid Background */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98115_1px,transparent_1px),linear-gradient(to_bottom,#10b98115_1px,transparent_1px)] bg-[size:32px_32px]"></div>

                  {/* Viewport Info Overlay */}
                  <div className="relative z-10 flex items-center justify-between text-xs">
                    <span className="font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                      {selectedPrompt}
                    </span>
                    <span className="text-slate-400 font-mono">{shaderPreset}</span>
                  </div>

                  <div className="relative h-80 my-3">{preview}</div>
                  {/* Export Options Bar */}
                  <div className="relative z-10 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-slate-400">Save studio settings</span>
                    <div className="flex items-center space-x-2">
                      {['JSON', 'TXT'].map(fmt => (
                        <button
                          key={fmt}
                          onClick={() => handleExport(fmt)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold transition-all"
                        >
                          <Download className="w-3.5 h-3.5 inline mr-1" />
                          <span>{fmt}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Toast for Export confirmation */}
                  {exportedFormat && (
                    <div className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs shadow-xl flex items-center space-x-2 animate-bounce">
                      <Check className="w-4 h-4" />
                      <span>Studio settings saved as {exportedFormat}</span>
                    </div>
                  )}

                </div>
              </div>

            </div>
          )}

          {/* TAB 2: PBR SHADER & LIGHTING */}
          {activeTab === 'materials' && (
            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              <div className="lg:col-span-3 h-72">{preview}</div>
              {/* Metallic Slider */}
              <div className="glass-cyber p-6 rounded-2xl border border-slate-800">
                <div className="flex justify-between items-center text-xs text-slate-400 mb-2">
                  <span>METALLIC REFLECTIVITY</span>
                  <span className="text-emerald-400 font-mono font-bold">{(metallic * 100).toFixed(0)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  aria-label="Metallic reflectivity" value={metallic}
                  onChange={(e) => setMetallic(Number(e.target.value))}
                  className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <p className="text-xs text-slate-400 mt-4">
                  Controls specular reflectivity and metallic conductor response for specular highlights.
                </p>
              </div>

              {/* Roughness Slider */}
              <div className="glass-cyber p-6 rounded-2xl border border-slate-800">
                <div className="flex justify-between items-center text-xs text-slate-400 mb-2">
                  <span>SURFACE ROUGHNESS</span>
                  <span className="text-teal-400 font-mono font-bold">{(roughness * 100).toFixed(0)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  aria-label="Surface roughness" value={roughness}
                  onChange={(e) => setRoughness(Number(e.target.value))}
                  className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-teal-500"
                />
                <p className="text-xs text-slate-400 mt-4">
                  Micro-facet scatter density. Lower values yield mirror-smooth reflections.
                </p>
              </div>

              {/* Emissive Glow */}
              <div className="glass-cyber p-6 rounded-2xl border border-slate-800">
                <div className="flex justify-between items-center text-xs text-slate-400 mb-2">
                  <span>NEON EMISSIVE INTENSITY</span>
                  <span className="text-cyan-400 font-mono font-bold">{(emissive * 100).toFixed(0)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  aria-label="Glow intensity" value={emissive}
                  onChange={(e) => setEmissive(Number(e.target.value))}
                  className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                
                <div className="mt-4 flex items-center space-x-3">
                  <span className="text-xs text-slate-400">Glow Hue:</span>
                  {['emerald', 'cyan', 'purple'].map(color => (
                    <button
                      key={color} aria-label={color} aria-pressed={glowColor===color}
                      onClick={() => setGlowColor(color)}
                      className={`w-6 h-6 rounded-full border-2 ${
                        color === 'emerald' ? 'bg-emerald-500' : color === 'cyan' ? 'bg-cyan-500' : 'bg-purple-500'
                      } ${glowColor === color ? 'border-white scale-110' : 'border-transparent'}`}
                    ></button>
                  ))}
                </div>
              </div>

            </div>
          )}

          {activeTab === 'telemetry' && (
            <div className="p-6 grid gap-4 sm:grid-cols-2">
              <div className="h-72">{preview}</div>
              <dl className="self-center">
                {Object.entries({Model:selectedPrompt, Parts:stats.parts,Triangles:stats.triangles?.toLocaleString(),Finish:shaderPreset,Mode:wireframeMode?'Wireframe':'Solid'}).map(([key,value])=>
                  <div key={key} className="flex justify-between gap-3 py-3 border-b border-slate-800 text-sm"><dt>{key}</dt><dd className="text-emerald-300">{value}</dd></div>)}
              </dl>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
