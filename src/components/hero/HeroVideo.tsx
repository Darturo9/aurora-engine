'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function HeroVideo() {
    return (
        <section className="relative h-screen w-full overflow-hidden bg-black text-white">
            {/* Background Layer */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2653&auto=format&fit=crop"
                    alt="Modern Architecture"
                    className="h-full w-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-background" />
            </div>

            {/* Content Layer */}
            <div className="container relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl"
                >
                    <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl">
                        Transformamos <br className="hidden sm:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-neutral-400">
                            Espacios
                        </span>
                    </h1>

                    <p className="mb-8 text-lg text-neutral-300 sm:text-xl md:max-w-2xl md:mx-auto">
                        Diseño arquitectónico y soluciones constructivas para quienes exigen excelencia y vanguardia.
                    </p>

                    <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                        <Button size="lg" className="bg-white text-black hover:bg-neutral-200 h-12 px-8 text-base">
                            Ver Catálogo
                        </Button>
                        <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white hover:text-black h-12 px-8 text-base backdrop-blur-sm transition-all border-2">
                            Solicitar Cotización <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <div className="h-12 w-6 rounded-full border-2 border-white/20 flex justify-center pt-2">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="h-1.5 w-1.5 rounded-full bg-white"
                    />
                </div>
            </motion.div>
        </section>
    );
}
