import React, { useEffect, useRef } from 'react';

const StorySection = () => {
    return (
        <section className="bg-crm py-24 md:py-32 px-6 overflow-hidden">
            <div className="container mx-auto max-w-6xl">

                {/* Section 1: The Origin */}
                <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24 mb-32">

                    {/* Image - Left */}
                    <div className="w-full md:w-1/2 relative h-[600px] md:h-[800px]">
                        <div className="absolute inset-0 bg-sage/5 transform -rotate-2 rounded-sm translate-x-4 translate-y-4"></div>
                        <img
                            src="/images/miswak-hand.png"
                            alt="Salvadora Persica Fibers"
                            className="w-full h-full object-cover shadow-xl relative z-10 grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                        />
                        <div className="absolute -bottom-10 -left-10 z-20 hidden md:block">
                            <span className="font-serif text-9xl text-sage/10 leading-none">01</span>
                        </div>
                    </div>

                    {/* Text - Right */}
                    <div className="w-full md:w-1/2 text-left">
                        <span className="text-sage/60 uppercase tracking-[0.3em] text-xs font-bold block mb-6">The Origin</span>
                        <h2 className="font-serif text-5xl md:text-6xl text-sage mb-8 leading-[1.1]">
                            Roots of <br /> <span className="italic">Pureness</span>
                        </h2>
                        <div className="h-px w-24 bg-wood/50 mb-8"></div>
                        <p className="text-charcoal/70 text-lg leading-relaxed font-light font-sans max-w-md">
                            Derived from the ancient <span className="italic font-serif text-sage">Salvadora Persica</span> tree, the Miswak has been a natural oral care tool for centuries.
                            Its roots are naturally saturated with fluoride, silica, and antimicrobial compounds that clean teeth
                            and strengthen gums without a single chemical additive.
                        </p>
                    </div>
                </div>

                {/* Section 2: The Craft */}
                <div className="flex flex-col md:flex-row-reverse items-center gap-16 md:gap-24">

                    {/* Image - Right */}
                    <div className="w-full md:w-1/2 relative h-[500px] md:h-[700px]">
                        <div className="absolute inset-0 bg-sage/5 transform rotate-2 rounded-sm -translate-x-4 translate-y-4"></div>
                        <img
                            src="/images/miswak-holder.png"
                            alt="Miswak Craft"
                            className="w-full h-full object-cover shadow-xl relative z-10"
                        />
                        <div className="absolute -top-10 -right-10 z-20 hidden md:block">
                            <span className="font-serif text-9xl text-sage/10 leading-none">02</span>
                        </div>
                    </div>

                    {/* Text - Left */}
                    <div className="w-full md:w-1/2 text-left md:text-right flex flex-col items-start md:items-end">
                        <span className="text-sage/60 uppercase tracking-[0.3em] text-xs font-bold block mb-6">The Craft</span>
                        <h2 className="font-serif text-5xl md:text-6xl text-sage mb-8 leading-[1.1]">
                            Harvested <br /> <span className="italic">by Hand</span>
                        </h2>
                        <div className="h-px w-24 bg-wood/50 mb-8"></div>
                        <p className="text-charcoal/70 text-lg leading-relaxed font-light font-sans max-w-md">
                            We select only the straightest, healthiest roots. Each stick is hand-trimmed and vacuum sealed
                            to preserve its natural moisture and freshness. It is not just a toothbrush; it is a connection
                            to the earth and a sustainable alternative for a modern mindful lifestyle.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default StorySection;
