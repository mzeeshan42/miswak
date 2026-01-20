import React from 'react';

const Hero = () => {
    return (
        <section className="bg-crm min-h-screen flex items-center justify-center relative overflow-hidden px-6 pt-20">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <div className="z-10 order-2 md:order-1 text-center md:text-left pl-0 md:pl-12">
                    <p className="text-wood uppercase tracking-[0.3em] text-xs font-semibold mb-6">
                        Organic Oral Care
                    </p>
                    <h1 className="font-serif text-6xl md:text-7xl text-wood leading-[1.1] mb-8">
                        Reviving Sunnah <br />
                        <span className="italic font-light">with Modern touch</span>
                    </h1>

                    <button className="bg-sage text-white px-10 py-3 rounded-full text-base font-medium hover:bg-[#69786a] transition-all shadow-lg hover:shadow-xl shadow-sage/20">
                        Shop Pure Miswak
                    </button>
                </div>

                {/* Product Image */}
                <div className="order-1 md:order-2 relative group flex justify-center">
                    {/* Background Blob */}
                    <div className="absolute inset-0 bg-white/40 rounded-[3rem] blur-3xl transform scale-110"></div>

                    {/* Image Container with Soft Shadow and Rounded Corners */}
                    <div className="relative z-10 bg-transparent rounded-[3rem] p-0">
                        <img
                            src="/miswak-reference.png"
                            alt="Pure Miswak Toothbrush"
                            className="relative z-10 w-full max-w-lg mx-auto transform transition-transform duration-700 hover:scale-105"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
