import { ArrowRight, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import elasticsImage from '@/assets/product-elastics.jpg';
import lacesImage from '@/assets/product-laces.jpg';
import threadsImage from '@/assets/product-threads.jpg';
import accessoriesImage from '@/assets/product-accessories.jpg';

const Products = () => {
  const navigate = useNavigate();
  
  const products = [
    {
      id: 1,
      title: "Elastics & Elastic Bands",
      description: "High-quality elastic bands in various widths, colors, and strengths. Perfect for waistbands, sleeves, and garment finishing.",
      image: elasticsImage,
      features: ["Multiple widths available", "Durable and flexible", "Color variety", "Wholesale quantities"]
    },
    {
      id: 2,
      title: "Laces & Trims",
      description: "Elegant laces and decorative trims for adding beauty to garments. From delicate patterns to bold designs.",
      image: lacesImage,
      features: ["Intricate designs", "Premium materials", "Various patterns", "Custom options available"]
    }
    // Commented out for now - can be uncommented when needed
    // {
    //   id: 3,
    //   title: "Sewing Threads",
    //   description: "Professional-grade threads in all colors and weights. Ensuring strong, reliable stitching for every project.",
    //   image: threadsImage,
    //   features: ["Complete color range", "Different weights", "Strong and durable", "Bulk packaging"]
    // },
    // {
    //   id: 4,
    //   title: "Tailoring Accessories",
    //   description: "Essential accessories including buttons, zippers, measuring tools, and other tailoring necessities.",
    //   image: accessoriesImage,
    //   features: ["Complete range", "Quality materials", "Professional tools", "Competitive pricing"]
    // }
  ];

  const handleInquiry = () => {
    navigate('/#contact');
  };

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  return (
    <section id="products" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive range of premium tailoring materials for all your garment manufacturing needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product) => (
            <div 
              key={product.id}
              className="bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-soft)] card-hover cursor-pointer"
              onClick={() => handleProductClick(product.id)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-64 object-cover transition-transform duration-[var(--transition-slow)] hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {product.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {product.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-2">Key Features:</h4>
                  <ul className="grid grid-cols-2 gap-1">
                    {product.features.map((feature, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-center">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleInquiry();
                    }}
                    className="btn-primary flex items-center gap-2 flex-1"
                  >
                    <Mail size={16} />
                    Send Inquiry
                  </button>
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleProductClick(product.id);
                    }}
                    className="btn-outline flex items-center gap-2"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary/5 to-accent-orange/5 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Need Custom Solutions?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              We understand that every business has unique requirements. Contact us for custom orders, 
              bulk pricing, and specialized tailoring materials tailored to your needs.
            </p>
            <a href="#contact" className="btn-accent inline-flex items-center gap-2">
              Get Custom Quote
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;