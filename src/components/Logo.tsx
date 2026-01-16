export default function Logo() {
  return (
    <div className="flex items-start w-[139px]">
      <div className="h-8 w-[139px] relative">
        {/* Logomark */}
        <div className="absolute left-0 top-0 bottom-0 w-8">
          <div className="relative w-8 h-8 rounded-lg overflow-hidden shadow-md border border-black/10">
            {/* Background gradient */}
            <div 
              className="absolute inset-0"
              style={{
                background: "linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, rgba(10, 13, 18, 0.2) 100%), white"
              }}
            />
            {/* Grid pattern */}
            <div className="absolute inset-0">
              <svg viewBox="0 0 32 32" className="w-full h-full">
                <defs>
                  <pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse">
                    <path d="M 8 0 L 0 0 0 8" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="32" height="32" fill="url(#grid)" />
              </svg>
            </div>
            {/* Center circle */}
            <div className="absolute inset-[25%] rounded-full bg-gradient-to-b from-brand-600 to-brand-700 shadow-sm">
              <div className="absolute top-[10%] left-[20%] w-[60%] h-[20%] bg-white/30 rounded-full blur-[1px]" />
            </div>
            {/* Blur overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-white/20 backdrop-blur-sm rounded-b-lg" />
          </div>
        </div>
        {/* Logotype */}
        <div className="absolute left-[42px] top-1/2 -translate-y-1/2">
          <span className="text-[#181D27] font-semibold text-lg tracking-tight">Untitled UI</span>
        </div>
      </div>
    </div>
  );
}
