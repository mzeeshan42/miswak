import React from 'react';
import { ArrowDown } from 'lucide-react';

const ShowcaseHero = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/miswak-reference.png"
                    alt="Pure Miswak Ritual"
                    className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-black/20 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-sage/40 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-6 animate-fade-in-up">
                <h2 className="text-crm/90 uppercase tracking-[0.2em] text-sm md:text-base mb-6 font-medium">
                    Nature's Original Toothbrush
                </h2>
                <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-crm mb-8 leading-tight tracking-tight drop-shadow-lg">
                    The Ancient <br /> <span className="italic font-light opacity-90">Ritual</span>
                </h1>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 text-crm/80 flex flex-col items-center gap-2 animate-bounce-slow">
                <span className="text-[10px] uppercase tracking-widest">Scroll</span>
                <ArrowDown className="w-4 h-4" />
            </div>
        </section>
    );
};

export default ShowcaseHero;
