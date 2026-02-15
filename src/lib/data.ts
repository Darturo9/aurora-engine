export interface Product {
    id: string;
    title: string;
    category: string;
    image: string;
    price: string;
}

export const products: Product[] = [
    {
        id: '1',
        title: 'Cocina Minimalista Matte Black',
        category: 'Cocinas',
        image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2670&auto=format&fit=crop',
        price: 'Desde Q45,000',
    },
    {
        id: '2',
        title: 'Baño Principal Luxury Marble',
        category: 'Baños',
        image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=2669&auto=format&fit=crop',
        price: 'Desde Q25,000',
    },
    {
        id: '3',
        title: 'Sala de Estar Escandinava',
        category: 'Interiores',
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop',
        price: 'Consultar',
    },
    {
        id: '4',
        title: 'Iluminación Inteligente',
        category: 'Tecnología',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop',
        price: 'Desde Q8,500',
    },
    {
        id: '5',
        title: 'Grifería Gold Edition',
        category: 'Accesorios',
        image: '/micheile-henderson-gLZP1Alf-9c-unsplash.jpg',
        price: 'Q3,200',
    },
    {
        id: '6',
        title: 'Revestimiento Piedra Natural',
        category: 'Acabados',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop',
        price: 'Q450/m²',
    },
];
