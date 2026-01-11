import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './News.css';

const News = () => {
    const [sectionRef, sectionVisible] = useScrollAnimation();
    const [selectedArticle, setSelectedArticle] = useState(null);

    const articles = [
        {
            id: 1,
            category: 'Market Insights',
            date: 'Jan 10, 2026',
            readTime: '5 min read',
            author: 'Michael Sterling',
            authorRole: 'Senior Automotive Analyst',
            authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
            title: 'The Rise of Hybrid Hypercars: A New Era of Performance',
            excerpt: 'How electrification is reshaping the landscape of ultra-high-performance vehicles and what it means for collectors.',
            image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80',
            featured: true,
            content: `
        <p>The automotive world is witnessing a revolutionary transformation as hybrid technology becomes the new standard in hypercar performance. This shift represents not just an evolution, but a complete reimagining of what's possible in ultra-high-performance vehicles.</p>
        
        <h3>The New Performance Paradigm</h3>
        <p>Gone are the days when electrification was seen as a compromise. Today's hybrid hypercars are setting records that were once thought impossible. The Ferrari SF90 Stradale, with its 986 combined horsepower, accelerates to 60 mph in just 2.5 seconds. The McLaren Artura demonstrates that weight savings and electric power can coexist beautifully.</p>
        
        <h3>What This Means for Collectors</h3>
        <p>For serious collectors, the hybrid revolution presents both opportunities and challenges. Early adoption of hybrid hypercars may prove to be a wise investment, as these vehicles represent a pivotal moment in automotive history. However, the complexity of hybrid systems also raises questions about long-term maintenance and preservation.</p>
        
        <blockquote>"The hybrid hypercar isn't just the future – it's already here, and it's faster than anything we've seen before."</blockquote>
        
        <h3>Key Models to Watch</h3>
        <ul>
          <li><strong>Ferrari SF90 XX Stradale</strong> - The most powerful road car Ferrari has ever made</li>
          <li><strong>McLaren Artura Spider</strong> - Open-top hybrid performance</li>
          <li><strong>Porsche 918 Spyder Success Stories</strong> - Values continue to climb</li>
          <li><strong>Lamborghini Revuelto</strong> - V12 hybrid represents the future of Lamborghini</li>
        </ul>
        
        <h3>Investment Outlook</h3>
        <p>Market analysts predict that hybrid hypercars from established manufacturers will see significant appreciation over the next decade. Limited production numbers combined with the historical significance of this transitional period make these vehicles particularly attractive for long-term investment.</p>
        
        <p>The key advice for collectors? Act now while inventory is available, and focus on models with the lowest production numbers and most advanced technology packages.</p>
      `,
            tags: ['Hybrid Technology', 'Hypercars', 'Investment', 'Ferrari', 'McLaren'],
        },
        {
            id: 2,
            category: 'Collector\'s Guide',
            date: 'Jan 8, 2026',
            readTime: '4 min read',
            author: 'Victoria Chen',
            authorRole: 'Classic Car Specialist',
            authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
            title: 'Top 10 Appreciating Classic Cars in 2026',
            excerpt: 'Expert analysis on which vintage automobiles are showing the strongest value growth this year.',
            image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=80',
            featured: false,
            content: `
        <p>The classic car market continues to show remarkable resilience and growth in 2026. Our team of experts has analyzed market trends, auction results, and private sales to bring you the definitive list of appreciating classics.</p>
        
        <h3>The Top Performers</h3>
        
        <h4>1. Ferrari 250 GTO (1962-1964)</h4>
        <p>The undisputed king of collector cars, values have increased 15% this year alone. Recent private sales have exceeded $70 million for exceptional examples.</p>
        
        <h4>2. Porsche 911 Carrera RS 2.7 (1973)</h4>
        <p>Often called the greatest 911 ever made, clean examples now command over $1.5 million. Originality is key.</p>
        
        <h4>3. BMW M1 (1978-1981)</h4>
        <p>With only 453 road cars produced, the M1 represents BMW's supercar era. Values have doubled in five years.</p>
        
        <blockquote>"Condition, provenance, and documentation remain the three pillars of classic car value."</blockquote>
        
        <h3>Market Trends to Watch</h3>
        <p>Younger collectors are entering the market with different preferences. Japanese classics like the Toyota 2000GT and Nissan Skyline GT-R are seeing unprecedented interest from millennials.</p>
        
        <h3>Investment Recommendations</h3>
        <ul>
          <li>Focus on cars with documented history</li>
          <li>Original, unrestored examples often outperform restored cars</li>
          <li>Low-production special editions maintain strong values</li>
          <li>Consider storage and maintenance costs in your ROI calculations</li>
        </ul>
      `,
            tags: ['Classic Cars', 'Investment', 'Ferrari', 'Porsche', 'Market Analysis'],
        },
        {
            id: 3,
            category: 'Event Coverage',
            date: 'Jan 5, 2026',
            readTime: '3 min read',
            author: 'James Morrison',
            authorRole: 'Events Correspondent',
            authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
            title: 'Highlights from Geneva Motor Show 2026',
            excerpt: 'The most impressive reveals and world premieres from this year\'s prestigious automotive showcase.',
            image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1200&q=80',
            featured: false,
            content: `
        <p>The Geneva Motor Show 2026 delivered on its promise of spectacular reveals and groundbreaking technology. Here are the highlights that had the automotive world buzzing.</p>
        
        <h3>Show-Stopping Debuts</h3>
        
        <h4>Bugatti Tourbillon</h4>
        <p>The successor to the Chiron was finally unveiled, featuring a naturally aspirated V16 hybrid powertrain producing over 1,800 horsepower. Limited to 250 units at €3.8 million each.</p>
        
        <h4>Pagani Utopia Roadster</h4>
        <p>Horacio Pagani presented the open-top version of the Utopia, featuring a removable carbon fiber hardtop and enhanced aerodynamics. All 130 units are already allocated.</p>
        
        <h4>Koenigsegg Gemera Four-Seater</h4>
        <p>Production specifications for the revolutionary four-seat hypercar were announced, with deliveries beginning Q3 2026.</p>
        
        <blockquote>"Geneva 2026 proved that the future of luxury performance is brighter than ever."</blockquote>
        
        <h3>Technology Showcases</h3>
        <p>Beyond the reveals, manufacturers showcased advances in sustainable materials, autonomous driving integration, and next-generation battery technology that promises 1000+ km range.</p>
      `,
            tags: ['Geneva Motor Show', 'Bugatti', 'Pagani', 'Koenigsegg', 'New Releases'],
        },
        {
            id: 4,
            category: 'Maintenance Tips',
            date: 'Jan 3, 2026',
            readTime: '6 min read',
            author: 'David Thompson',
            authorRole: 'Technical Director',
            authorAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80',
            title: 'Preserving Your Investment: Storage Best Practices',
            excerpt: 'Essential guidelines for maintaining your exotic car collection in pristine condition year-round.',
            image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80',
            featured: false,
            content: `
        <p>Proper storage is crucial for maintaining the value and condition of high-value automobiles. Whether you're storing a single supercar or managing a multi-million dollar collection, these best practices will help preserve your investment.</p>
        
        <h3>Climate Control Is Non-Negotiable</h3>
        <p>Temperature fluctuations and humidity are the enemies of collectible cars. Maintain a consistent temperature between 55-75°F (13-24°C) with humidity levels of 40-50%. Invest in a quality dehumidifier and HVAC system.</p>
        
        <h3>Battery Maintenance</h3>
        <p>Modern exotics have complex electrical systems. Always use a quality battery tender, and for extended storage, consider disconnecting the battery entirely. Some vehicles require specific procedures – always consult your owner's manual.</p>
        
        <h3>Tire Care</h3>
        <ul>
          <li>Inflate tires to maximum recommended pressure</li>
          <li>Use quality tire cradles or flat-spot prevention products</li>
          <li>Consider placing the vehicle on jack stands for storage exceeding 6 months</li>
          <li>UV-protective tire covers prevent sidewall deterioration</li>
        </ul>
        
        <h3>Fluid Considerations</h3>
        <p>Fresh oil before storage prevents acidic buildup. Fill the fuel tank completely and add a quality fuel stabilizer. For multi-year storage, consider draining the fuel system entirely.</p>
        
        <blockquote>"The cost of proper storage is minimal compared to the restoration costs of a neglected exotic."</blockquote>
        
        <h3>Cover Selection</h3>
        <p>Indoor car covers should be breathable, soft, and custom-fitted. Avoid plastic covers that can trap moisture. For ultimate protection, consider a sealed bubble system that creates a controlled micro-environment.</p>
      `,
            tags: ['Maintenance', 'Storage', 'Car Care', 'Preservation', 'Collection Management'],
        },
    ];

    const featuredArticle = articles.find(a => a.featured);
    const regularArticles = articles.filter(a => !a.featured);

    const openArticle = (article) => {
        setSelectedArticle(article);
        document.body.style.overflow = 'hidden';
    };

    const closeArticle = () => {
        setSelectedArticle(null);
        document.body.style.overflow = '';
    };

    return (
        <section id="news" className="news section">
            {/* Background */}
            <div className="news__bg"></div>

            <div className="container">
                {/* Header */}
                <div className="news__header">
                    <div className="news__header-left">
                        <span className="section-label">Latest Updates</span>
                        <h2 className="news__title">
                            Automotive <span className="text-gradient">Insights</span>
                        </h2>
                    </div>
                    <button className="news__view-all">
                        View All Articles
                        <span>→</span>
                    </button>
                </div>

                {/* Articles Grid */}
                <div
                    ref={sectionRef}
                    className={`news__grid ${sectionVisible ? 'visible' : ''}`}
                >
                    {/* Featured Article */}
                    {featuredArticle && (
                        <article className="news__featured" onClick={() => openArticle(featuredArticle)}>
                            <div className="news__featured-image">
                                <img src={featuredArticle.image} alt={featuredArticle.title} />
                                <div className="news__featured-overlay"></div>
                                <span className="news__featured-badge">Featured</span>
                            </div>
                            <div className="news__featured-content">
                                <div className="news__meta">
                                    <span className="news__category">{featuredArticle.category}</span>
                                    <span className="news__date">{featuredArticle.date}</span>
                                    <span className="news__read-time">{featuredArticle.readTime}</span>
                                </div>
                                <h3 className="news__featured-title">{featuredArticle.title}</h3>
                                <p className="news__featured-excerpt">{featuredArticle.excerpt}</p>
                                <span className="news__read-more">
                                    Read Article <span>→</span>
                                </span>
                            </div>
                        </article>
                    )}

                    {/* Regular Articles */}
                    <div className="news__articles">
                        {regularArticles.map((article, index) => (
                            <article
                                key={article.id}
                                className="news__article"
                                style={{ transitionDelay: `${(index + 1) * 0.15}s` }}
                                onClick={() => openArticle(article)}
                            >
                                <div className="news__article-image">
                                    <img src={article.image} alt={article.title} />
                                    <div className="news__article-overlay"></div>
                                </div>
                                <div className="news__article-content">
                                    <div className="news__meta">
                                        <span className="news__category">{article.category}</span>
                                        <span className="news__date">{article.date}</span>
                                    </div>
                                    <h4 className="news__article-title">{article.title}</h4>
                                    <p className="news__article-excerpt">{article.excerpt}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Newsletter CTA */}
                <div className="news__newsletter">
                    <div className="news__newsletter-content">
                        <h3 className="news__newsletter-title">Stay Informed</h3>
                        <p className="news__newsletter-desc">
                            Subscribe to receive exclusive market insights and new arrivals directly to your inbox.
                        </p>
                    </div>
                    <form className="news__newsletter-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Enter your email" className="news__newsletter-input" />
                        <button type="submit" className="news__newsletter-btn">Subscribe</button>
                    </form>
                </div>
            </div>

            {/* Article Modal */}
            {selectedArticle && (
                <div className="article-modal" onClick={closeArticle}>
                    <div className="article-modal__wrapper" onClick={(e) => e.stopPropagation()}>
                        <button className="article-modal__close" onClick={closeArticle}>
                            <span>✕</span>
                        </button>

                        {/* Hero Image */}
                        <div className="article-modal__hero">
                            <img src={selectedArticle.image} alt={selectedArticle.title} />
                            <div className="article-modal__hero-overlay"></div>
                            <div className="article-modal__hero-content">
                                <span className="article-modal__category">{selectedArticle.category}</span>
                                <h1 className="article-modal__title">{selectedArticle.title}</h1>
                            </div>
                        </div>

                        {/* Article Content */}
                        <div className="article-modal__content">
                            {/* Meta Info */}
                            <div className="article-modal__meta">
                                <div className="article-modal__author">
                                    <img src={selectedArticle.authorAvatar} alt={selectedArticle.author} />
                                    <div>
                                        <span className="article-modal__author-name">{selectedArticle.author}</span>
                                        <span className="article-modal__author-role">{selectedArticle.authorRole}</span>
                                    </div>
                                </div>
                                <div className="article-modal__info">
                                    <span>{selectedArticle.date}</span>
                                    <span>•</span>
                                    <span>{selectedArticle.readTime}</span>
                                </div>
                            </div>

                            {/* Body */}
                            <div
                                className="article-modal__body"
                                dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
                            />

                            {/* Tags */}
                            <div className="article-modal__tags">
                                {selectedArticle.tags.map((tag, i) => (
                                    <span key={i} className="article-modal__tag">{tag}</span>
                                ))}
                            </div>

                            {/* Share */}
                            <div className="article-modal__share">
                                <span className="article-modal__share-label">Share this article:</span>
                                <div className="article-modal__share-buttons">
                                    <button className="article-modal__share-btn">Twitter</button>
                                    <button className="article-modal__share-btn">LinkedIn</button>
                                    <button className="article-modal__share-btn">Facebook</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default News;
