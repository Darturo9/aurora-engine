'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Product } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { ProductModal } from './ProductModal';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <motion.div
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="group relative mb-8 overflow-hidden rounded-xl bg-neutral-100 cursor-pointer"
                onClick={() => setIsModalOpen(true)}
            >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                    {/* Usando img estándar por ahora para evitar configuración de dominios next/image con Unsplash 
            En producción usaríamos next/image configurado */}
                    <img
                        src={product.image}
                        alt={product.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    {/* Action Button */}
                    <div className="absolute bottom-4 right-4 translate-y-10 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <Button size="icon" className="h-10 w-10 rounded-full bg-white text-black hover:bg-neutral-200">
                            <Plus className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="text-xs uppercase tracking-wider text-neutral-300">{product.category}</p>
                    <h3 className="font-medium">{product.title}</h3>
                    <p className="mt-1 text-sm font-semibold">{product.price}</p>
                </div>
            </motion.div>

            <ProductModal product={product} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}
