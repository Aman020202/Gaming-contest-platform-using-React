import React from 'react';

const Sigma = () => {
  return (
    <div className="min-h-screen bg-[#070709] bg-grid-white/[0.02] flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full z-10 flex flex-col items-center mt-12 mb-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
            Design Prototyping
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-indigo-200 to-indigo-800 tracking-tight mb-6">
            Sigma Prototype Viewer
          </h1>
          <p className="text-lg text-white/50 max-w-2xl mx-auto font-medium leading-relaxed">
            This space is dedicated to hosting your interactive prototypes and design iterations. 
            You can embed your Figma or Sigma design frames below.
          </p>
        </div>

        {/* Prototype Container Placeholder */}
        <div className="w-full aspect-video md:aspect-[16/9] lg:aspect-[21/9] bg-[#0f1117] backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl flex flex-col overflow-hidden relative group">
          
          {/* Top Bar (MacOS Style) */}
          <div className="h-12 border-b border-white/5 bg-white/5 flex items-center px-4 gap-2 relative z-10">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-sm" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-sm" />
              <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-sm" />
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 bg-black/40 px-6 py-1 rounded-full text-xs text-white/40 font-mono tracking-widest">
              sigma-prototype-viewer
            </div>
          </div>
          
          {/* Main Embed Area */}
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center border-dashed border-2 border-white/5 m-6 rounded-xl relative transition-all group-hover:border-indigo-500/30 group-hover:bg-indigo-500/5">
             <div className="w-20 h-20 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6 ring-1 ring-white/10 group-hover:ring-indigo-500/30 transition-all">
                <svg className="w-10 h-10 text-indigo-400/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
             </div>
             
             <h3 className="text-2xl font-bold text-white mb-3">Embed Your Prototype</h3>
             <p className="text-white/50 text-base max-w-md mx-auto mb-8">
               Replace this container with your actual prototype embed iframe (Figma, Framer, etc.) to showcase interactive user flows to your team.
             </p>
             <button 
                className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-semibold transition-all hover:border-white/20 active:scale-95 flex items-center gap-2"
                onClick={() => alert("Replace this placeholder with your actual Sigma/Figma <iframe> embed.")}
             >
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
               </svg>
               Add Embed Code
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sigma;
