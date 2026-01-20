import React from 'react';
import { Leaf, Moon, RefreshCw } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }) => (
    <div className="bg-white p-10 rounded-[1.5rem] border border-gray-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.03)] hover:shadow-lg transition-all duration-300 text-center group h-full flex flex-col items-center">
        <div className="w-12 h-12 bg-[#EFF3F0] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#E0E8E1] transition-colors">
            <Icon className="w-5 h-5 text-sage" strokeWidth={1.5} />
        </div>
        <h3 className="font-serif text-xl text-wood mb-4">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed font-light max-w-[250px] mx-auto">{description}</p>
    </div>
);

const Features = () => {
    const features = [
        {
            icon: Leaf,
            title: "100% Natural",
            description: "Harvested from the roots of the Salvadora persica tree. Chemical-free and rich in natural minerals."
        },
        {
            icon: Moon,
            title: "Sunnah Inspired",
            description: "Reviving the timeless tradition of the Prophet (PBUH) in a convenient, modern format."
        },
        {
            icon: RefreshCw,
            title: "Replaceable Heads",
            description: "Eco-friendly design with easily swappable heads to minimize waste and maximize hygiene."
        }
    ];

    return (
        <section className="py-32 bg-white relative">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center mb-20">
                    <span className="text-xs text-gray-400 font-bold tracking-[0.2em] uppercase block mb-4">Why Choose Us</span>
                    <h2 className="font-serif text-4xl text-wood">The Pure Miswak Difference</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
