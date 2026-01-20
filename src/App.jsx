import React from 'react';
import ShowcaseHero from './components/ShowcaseHero';
import StorySection from './components/StorySection';
import Features from './components/Features';

function App() {
    return (
        <main className="w-full bg-crm">
            <nav className="absolute top-0 left-0 w-full p-8 flex justify-between items-center z-50">
                <div className="text-xl md:text-2xl font-serif font-bold text-white md:text-crm tracking-widest uppercase">Pure Miswak</div>
                <div className="hidden md:flex gap-12 text-white/90 md:text-crm/80 text-xs font-bold tracking-[0.2em] uppercase">
                    <a href="#" className="hover:text-white transition-colors">The Ritual</a>
                    <a href="#" className="hover:text-white transition-colors">Origin</a>
                    <a href="#" className="hover:text-white transition-colors">Shop</a>
                </div>
            </nav>

            <ShowcaseHero />
            <StorySection />

            {/* Features can remain as a footer/secondary element or receive a minor update style-wise via CSS */}
            <Features />

            <footer className="bg-sage text-crm py-20 px-6">
                <div className="container mx-auto flex flex-col items-center text-center">
                    <p className="font-serif text-3xl mb-8">Pure Miswak</p>
                    <div className="h-px w-12 bg-white/20 mb-8"></div>
                    <p className="text-sm opacity-60 tracking-widest uppercase">© 2026 Pure Miswak. Nature's design.</p>
                </div>
            </footer>
        </main>
    );
}

export default App;
