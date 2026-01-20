import React from 'react';
import { Sparkles } from 'lucide-react';

const ImageGrid = () => {
    return (
        <section className="py-20 bg-crm px-6">
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-[400px]">

                    {/* Top Left: Holder - Pure Miswak */}
                    <div className="relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                        <img
                            src="/images/miswak-holder.png"
                            alt="Pure Miswak Holder"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-8 right-8 flex items-center gap-2 animate-fade-in">
                            <h3 className="font-serif text-3xl md:text-4xl text-wood/90 drop-shadow-sm">Pure Miswak</h3>
                            <Sparkles className="w-6 h-6 text-[#FDFBF7] opacity-80" strokeWidth={1.5} />
                        </div>
                    </div>

                    {/* Top Right: Bowl - Decorative */}
                    <div className="relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                        <img
                            src="/images/miswak-bowl.png"
                            alt="Miswak Bowl"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>

                    {/* Bottom Left: Hand - Spiritual Ritual */}
                    <div className="relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                        <img
                            src="/images/miswak-hand.png"
                            alt="Spiritual Ritual"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-8 left-8">
                            <h3 className="font-serif text-3xl md:text-4xl text-wood/90 drop-shadow-sm italic">Spiritual Ritual</h3>
                        </div>
                    </div>

                    {/* Bottom Right: Prayer Mat - Sustainable Smile & Ancient Tradition */}
                    <div className="relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                        <img
                            src="/images/miswak-prayer.png"
                            alt="Ancient Tradition"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-8 right-8 md:top-12 md:right-12 text-right">
                            <h3 className="font-serif text-3xl md:text-4xl text-wood/90 drop-shadow-sm mb-2">Sustainable Smile</h3>
                        </div>
                        <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
                            <h3 className="font-serif text-3xl md:text-4xl text-white/95 drop-shadow-md">Ancient Tradition</h3>
                            <Sparkles className="w-8 h-8 text-white/80 absolute -right-10 top-1/2 -translate-y-1/2" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ImageGrid;
