import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Products.css';

const Products = () => {
    const [sectionRef, sectionVisible] = useScrollAnimation();
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedCar, setSelectedCar] = useState(null);

    const categories = ['All', 'Supercars', 'Hypercars', 'Sports', 'Grand Tourers', 'Electric'];

    const products = [
        {
            id: 1,
            name: 'Bugatti Chiron Super Sport',
            category: 'Hypercars',
            price: '$3,825,000',
            year: '2024',
            mileage: '500 mi',
            image: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=600&q=80',
            specs: { power: '1,578 HP', speed: '273 MPH', engine: 'W16 Quad-Turbo' },
        },
        {
            id: 2,
            name: 'Ferrari 296 GTB',
            category: 'Supercars',
            price: '$322,986',
            year: '2024',
            mileage: '1,200 mi',
            image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&q=80',
            specs: { power: '819 HP', speed: '205 MPH', engine: 'V6 Hybrid' },
        },
        {
            id: 3,
            name: 'Rolls-Royce Spectre',
            category: 'Electric',
            price: '$420,000',
            year: '2024',
            mileage: '800 mi',
            image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=600&q=80',
            specs: { power: '577 HP', speed: '155 MPH', engine: 'Dual Electric' },
        },
        {
            id: 4,
            name: 'Bentley Continental GT',
            category: 'Grand Tourers',
            price: '$235,225',
            year: '2024',
            mileage: '2,300 mi',
            image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80',
            specs: { power: '650 HP', speed: '208 MPH', engine: 'W12 Twin-Turbo' },
        },
        {
            id: 5,
            name: 'Koenigsegg Jesko',
            category: 'Hypercars',
            price: '$3,400,000',
            year: '2024',
            mileage: '150 mi',
            image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80',
            specs: { power: '1,600 HP', speed: '330 MPH', engine: 'V8 Twin-Turbo' },
        },
        {
            id: 6,
            name: 'Porsche Taycan Turbo S',
            category: 'Electric',
            price: '$187,400',
            year: '2024',
            mileage: '3,500 mi',
            image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600&q=80',
            specs: { power: '750 HP', speed: '162 MPH', engine: 'Dual Electric' },
        },
        {
            id: 7,
            name: 'Mercedes-AMG GT',
            category: 'Sports',
            price: '$163,450',
            year: '2024',
            mileage: '4,200 mi',
            image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=600&q=80',
            specs: { power: '577 HP', speed: '196 MPH', engine: 'V8 Twin-Turbo' },
        },
        {
            id: 8,
            name: 'Aston Martin Valkyrie',
            category: 'Hypercars',
            price: '$3,200,000',
            year: '2024',
            mileage: '200 mi',
            image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=600&q=80',
            specs: { power: '1,160 HP', speed: '250 MPH', engine: 'V12 Hybrid' },
        },
    ];

    const filteredProducts = activeCategory === 'All'
        ? products
        : products.filter(p => p.category === activeCategory);

    const openModal = (car) => setSelectedCar(car);
    const closeModal = () => setSelectedCar(null);

    return (
        <section id="products" className="products section">
            {/* Background */}
            <div className="products__bg"></div>

            <div className="container">
                {/* Section Header */}
                <div className="section-header">
                    <span className="section-label">Our Inventory</span>
                    <h2 className="section-title">
                        Exclusive <span className="text-gradient">Collection</span>
                    </h2>
                    <p className="section-subtitle">
                        Browse our carefully curated selection of the world's most prestigious automobiles,
                        each meticulously inspected and certified for excellence.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="products__filters">
                    {categories.map((category) => (
                        <button
                            key={category}
                            className={`products__filter ${activeCategory === category ? 'active' : ''}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Products Grid */}
                <div
                    ref={sectionRef}
                    className={`products__grid ${sectionVisible ? 'visible' : ''}`}
                >
                    {filteredProducts.map((product, index) => (
                        <div
                            key={product.id}
                            className="products__card"
                            style={{ transitionDelay: `${index * 0.1}s` }}
                            onClick={() => openModal(product)}
                        >
                            {/* Image */}
                            <div className="products__card-image">
                                <img src={product.image} alt={product.name} />
                                <div className="products__card-overlay"></div>

                                {/* Quick View */}
                                <div className="products__card-quick">
                                    <span>View Details</span>
                                </div>

                                {/* Category Tag */}
                                <span className="products__card-tag">{product.category}</span>
                            </div>

                            {/* Info */}
                            <div className="products__card-info">
                                <h3 className="products__card-name">{product.name}</h3>
                                <div className="products__card-meta">
                                    <span>{product.year}</span>
                                    <span>•</span>
                                    <span>{product.mileage}</span>
                                </div>
                                <div className="products__card-bottom">
                                    <span className="products__card-price">{product.price}</span>
                                    <button className="products__card-btn">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Hover Border */}
                            <div className="products__card-border"></div>
                        </div>
                    ))}
                </div>

                {/* Load More */}
                <div className="products__load-more">
                    <button className="btn btn-outline">
                        Load More Vehicles
                    </button>
                </div>
            </div>

            {/* Modal */}
            {selectedCar && (
                <div className="products__modal" onClick={closeModal}>
                    <div className="products__modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="products__modal-close" onClick={closeModal}>
                            ✕
                        </button>

                        <div className="products__modal-image">
                            <img src={selectedCar.image} alt={selectedCar.name} />
                        </div>

                        <div className="products__modal-info">
                            <span className="products__modal-category">{selectedCar.category}</span>
                            <h2 className="products__modal-name">{selectedCar.name}</h2>

                            <div className="products__modal-specs">
                                <div className="products__modal-spec">
                                    <span className="products__modal-spec-label">Power</span>
                                    <span className="products__modal-spec-value">{selectedCar.specs.power}</span>
                                </div>
                                <div className="products__modal-spec">
                                    <span className="products__modal-spec-label">Top Speed</span>
                                    <span className="products__modal-spec-value">{selectedCar.specs.speed}</span>
                                </div>
                                <div className="products__modal-spec">
                                    <span className="products__modal-spec-label">Engine</span>
                                    <span className="products__modal-spec-value">{selectedCar.specs.engine}</span>
                                </div>
                            </div>

                            <div className="products__modal-details">
                                <div className="products__modal-detail">
                                    <span>Year:</span>
                                    <span>{selectedCar.year}</span>
                                </div>
                                <div className="products__modal-detail">
                                    <span>Mileage:</span>
                                    <span>{selectedCar.mileage}</span>
                                </div>
                            </div>

                            <div className="products__modal-price">
                                <span className="products__modal-price-label">Starting From</span>
                                <span className="products__modal-price-value">{selectedCar.price}</span>
                            </div>

                            <div className="products__modal-actions">
                                <a href="#contact" className="btn btn-primary" onClick={closeModal}>
                                    Schedule Test Drive
                                </a>
                                <button className="btn btn-outline" onClick={closeModal}>
                                    Request More Info
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Products;
