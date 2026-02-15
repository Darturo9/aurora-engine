'use client';

import { Product } from '@/lib/data';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
    products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
    return (
        <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}
