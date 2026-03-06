// Roomeo.jsx — “Coming soon” placeholder. No DB. Matches provided design.

import logoSvg from '../assets/logo.svg';

function Roomeo() {
    return (
        <div className="min-h-screen bg-[#fff] flex flex-col items-center justify-center font-sans text-[#111] overflow-hidden relative">
            {/* Roomeo logo (from MyRoomeo) */}
            <img
                src={logoSvg}
                alt="Roomeo"
                className="h-12 w-auto sm:h-14 max-w-[90vw] mb-4 object-contain"
            />

            <p className="text-base sm:text-lg text-black font-normal tracking-tight">
                Website Is Coming Soon
            </p>

            {/* Bottom characters peeking up */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md flex justify-center items-end gap-0 h-32 pointer-events-none">
                {/* Pink square — worried/sad, left */}
                <div
                    className="absolute bottom-0 left-[12%] w-14 h-14 sm:w-16 sm:h-16 rounded-lg bg-[#f9a8d4] border-2 border-black flex items-center justify-center"
                    style={{ transform: 'translateY(40%)' }}
                >
                    <div className="flex flex-col items-center gap-0.5">
                        <div className="flex gap-1">
                            <span className="w-1.5 h-1.5 border-b-2 border-black rounded-sm" style={{ transform: 'rotate(-10deg)' }} />
                            <span className="w-1.5 h-1.5 border-b-2 border-black rounded-sm" style={{ transform: 'rotate(10deg)' }} />
                        </div>
                        <span className="text-[8px] sm:text-[10px] leading-none">o</span>
                    </div>
                </div>
                {/* Large orange rounded — center-left, big smile */}
                <div
                    className="absolute bottom-0 left-[28%] w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#f97316] border-2 border-black flex items-center justify-center"
                    style={{ transform: 'translateY(35%)' }}
                >
                    <div className="flex flex-col items-center -mt-2">
                        <div className="flex gap-2">
                            <span className="w-3 h-3 rounded-full bg-black" />
                            <span className="w-3 h-3 rounded-full bg-black" />
                        </div>
                        <span className="text-xs sm:text-sm font-bold mt-1 w-8 h-2 border-b-2 border-black rounded-b-full" />
                    </div>
                </div>
                {/* Small blue house — center-right */}
                <div
                    className="absolute bottom-0 left-[52%] w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-[#7dd3fc] border-2 border-black flex items-center justify-center"
                    style={{ transform: 'translateY(45%)' }}
                >
                    <div className="flex flex-col items-center">
                        <div className="flex gap-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-white border border-black" />
                            <span className="w-1.5 h-1.5 rounded-full bg-white border border-black" />
                        </div>
                        <span className="text-[6px] leading-none">o</span>
                    </div>
                </div>
                {/* Green pill — right, curious */}
                <div
                    className="absolute bottom-0 right-[20%] w-16 h-12 sm:w-20 sm:h-14 rounded-full bg-[#22c55e] border-2 border-black flex items-center justify-center"
                    style={{ transform: 'translateY(50%)' }}
                >
                    <div className="flex flex-col items-center -mt-1">
                        <div className="flex gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-black" />
                            <span className="w-2.5 h-2.5 rounded-full bg-black" style={{ transform: 'translateY(-1px)' }} />
                        </div>
                        <span className="text-[8px] mt-0.5 border-b border-black w-4" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Roomeo;
