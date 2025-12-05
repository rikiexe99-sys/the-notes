import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode; user?: any; onViewChange?: (view: any) => void }> = ({ children, user, onViewChange }) => {
  return (
    <div className="min-h-screen w-full relative overflow-x-hidden bg-[#F2F0E9] text-[#1a1a1a]">
      {/* Grain Overlay */}
      <div className="bg-grain"></div>

      {/* Decorative Top Border */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-[#2c2c2c] z-50"></div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-lg mx-auto min-h-screen flex flex-col p-6 md:p-8">
        
        {/* Navigation Bar (only if logged in) */}
        {user && onViewChange && (
          <nav className="flex items-center justify-between mb-8 pb-4 border-b border-[#1a1a1a]/10">
            <button onClick={() => onViewChange('DASHBOARD')} className="font-serif font-bold text-xl tracking-tight">
              The Note.
            </button>
            <div className="flex items-center gap-4">
               <button 
                 onClick={() => onViewChange('DASHBOARD')}
                 className="text-xs uppercase tracking-widest hover:text-[#8B4513] transition-colors"
               >
                 Inbox
               </button>
               <button 
                 onClick={() => onViewChange('PROFILE')}
                 className="w-8 h-8 rounded-full bg-[#1a1a1a] text-[#F2F0E9] flex items-center justify-center font-serif italic text-sm border border-transparent hover:border-[#1a1a1a] hover:bg-transparent hover:text-[#1a1a1a] transition-all"
               >
                 {user.avatarInitial}
               </button>
            </div>
          </nav>
        )}

        {/* Not Logged In Header */}
        {!user && (
           <header className="absolute top-8 left-6 md:left-8 z-20">
             <h1 className="font-serif font-bold text-xl tracking-tight text-[#1a1a1a]">The Note.</h1>
           </header>
        )}

        <main className="flex-1 flex flex-col w-full relative">
          {children}
        </main>
        
        <footer className="py-8 text-center opacity-30 text-[10px] uppercase tracking-widest mt-auto">
          <p>Est. {new Date().getFullYear()} &bull; Anonymous Messaging</p>
        </footer>
      </div>
    </div>
  );
};