'use client';

import { Product } from '@/lib/data';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

interface ProductModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
    if (!product) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[800px] p-0 overflow-hidden sm:flex-row flex-col flex gap-0">
                <div className="w-full sm:w-1/2 aspect-video sm:aspect-auto relative bg-neutral-100">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="h-full w-full object-cover"
                    />
                </div>
                <div className="p-6 flex flex-col justify-center sm:w-1/2">
                    <DialogHeader className="mb-4">
                        <DialogTitle className="text-2xl font-bold">{product.title}</DialogTitle>
                        <DialogDescription className="text-lg text-primary mt-2 font-medium">
                            {product.price}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            Esta solución {product.category.toLowerCase()} combina diseño funcional con estética de alto nivel. Ideal para proyectos residenciales que buscan diferenciación.
                            <br /><br />
                            Incluye asesoría de instalación y garantía de 5 años.
                        </p>
                        <div className="flex gap-2">
                            <Button className="w-full gap-2">
                                <MessageCircle className="h-4 w-4" />
                                Cotizar por WhatsApp
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
