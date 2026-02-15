import { HeroVideo } from '@/components/hero/HeroVideo';
import { ProductGrid } from '@/components/showcase/ProductGrid';
import { products } from '@/lib/data';

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col bg-background">
            <HeroVideo />

            {/* Catalog Section */}
            <div id="catalogo" className="min-h-screen container mx-auto px-4 py-24">
                <div className="mb-12 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Catálogo Destacado</h2>
                        <p className="mt-2 text-muted-foreground">Explora nuestra colección de soluciones arquitectónicas.</p>
                    </div>
                    {/* Filter buttons could go here */}
                </div>

                <ProductGrid products={products} />
            </div>
        </main>
    );
}
