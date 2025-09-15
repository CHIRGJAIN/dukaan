import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, ArrowRight } from 'lucide-react';
import Navigation from './Navigation';
import Footer from './Footer';
import elasticsImage from '@/assets/product-elastics.jpg';
import lacesImage from '@/assets/product-laces.jpg';
import threadsImage from '@/assets/product-threads.jpg';
import accessoriesImage from '@/assets/product-accessories.jpg';

// Import lace images
import lace1 from '@/assets/laces/lace-1.jpg';
import lace2 from '@/assets/laces/lace-2.jpg';
import lace3 from '@/assets/laces/lace-3.jpg';
import lace4 from '@/assets/laces/lace-4.jpg';
import lace5 from '@/assets/laces/lace-5.jpg';
import lace6 from '@/assets/laces/lace-6.jpg';
import lace7 from '@/assets/laces/lace-7.jpg';
import lace8 from '@/assets/laces/lace-8.jpg';
import lace9 from '@/assets/laces/lace-9.jpg';
import lace10 from '@/assets/laces/lace-10.jpg';
import lace11 from '@/assets/laces/lace-11.jpg';
import lace12 from '@/assets/laces/lace-12.jpg';
import lace13 from '@/assets/laces/lace-13.jpg';
import lace14 from '@/assets/laces/lace-14.jpg';
import lace15 from '@/assets/laces/lace-15.jpg';
import lace16 from '@/assets/laces/lace-16.jpg';
import lace17 from '@/assets/laces/lace-17.jpg';
import lace18 from '@/assets/laces/lace-18.jpg';
import lace19 from '@/assets/laces/lace-19.jpg';
import lace20 from '@/assets/laces/lace-20.jpg';
import lace21 from '@/assets/laces/lace-21.jpg';

// Import elastic images
import elastic1 from '@/assets/elastics/elastic-1.jpg';
import elastic2 from '@/assets/elastics/elastic-2.jpg';
import elastic3 from '@/assets/elastics/elastic-3.jpg';
import elastic4 from '@/assets/elastics/elastic-4.jpg';
import elastic5 from '@/assets/elastics/elastic-5.jpg';
import elastic6 from '@/assets/elastics/elastic-6.jpg';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      title: "Elastics & Elastic Bands",
      description: "High-quality elastic bands in various widths, colors, and strengths. Perfect for waistbands, sleeves, and garment finishing.",
      image: elasticsImage,
      features: ["Multiple widths available", "Durable and flexible", "Color variety", "Wholesale quantities"],
      images: [
        elastic1,
        elastic2,
        elastic3,
        elastic4,
        elastic5,
        elastic6
      ]
    },
    {
      id: 2,
      title: "Laces & Trims",
      description: "Elegant laces and decorative trims for adding beauty to garments. From delicate patterns to bold designs.",
      image: lacesImage,
      features: ["Intricate designs", "Premium materials", "Various patterns", "Custom options available"],
      images: [
        lace1,
        lace2,
        lace3,
        lace4,
        lace5,
        lace6,
        lace7,
        lace8,
        lace9,
        lace10,
        lace11,
        lace12,
        lace13,
        lace14,
        lace15,
        lace16,
        lace17,
        lace18,
        lace19,
        lace20,
        lace21
      ]
    },
    {
      id: 3,
      title: "Sewing Threads",
      description: "Professional-grade threads in all colors and weights. Ensuring strong, reliable stitching for every project.",
      image: threadsImage,
      features: ["Complete color range", "Different weights", "Strong and durable", "Bulk packaging"],
      images: [
        threadsImage,
        threadsImage,
        threadsImage,
        threadsImage,
        threadsImage,
        threadsImage
      ]
    },
    {
      id: 4,
      title: "Tailoring Accessories",
      description: "Essential accessories including buttons, zippers, measuring tools, and other tailoring necessities.",
      image: accessoriesImage,
      features: ["Complete range", "Quality materials", "Professional tools", "Competitive pricing"],
      images: [
        accessoriesImage,
        accessoriesImage,
        accessoriesImage,
        accessoriesImage,
        accessoriesImage,
        accessoriesImage
      ]
    }
  ];

  const product = products.find(p => p.id === parseInt(id || '0'));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h1>
          <button 
            onClick={() => navigate('/')}
            className="btn-primary inline-flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handleInquiry = () => {
    navigate('/#contact');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
      <div className="container-custom py-8">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="btn-outline inline-flex items-center gap-2 mb-8"
        >
          <ArrowLeft size={16} />
          Back to Products
        </button>

        {/* Product Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              {product.title}
            </h1>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              {product.description}
            </p>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-foreground mb-4">Key Features:</h3>
              <ul className="grid grid-cols-1 gap-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="text-muted-foreground flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleInquiry}
                className="btn-primary flex items-center gap-2"
              >
                <Mail size={16} />
                Send Inquiry
              </button>
              
              <button
                onClick={() => navigate('/#contact')}
                className="btn-outline flex items-center gap-2"
              >
                Get Quote
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Main Product Image */}
          <div className="relative">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-96 object-cover rounded-2xl shadow-[var(--shadow-soft)]"
            />
          </div>
        </div>

        {/* Product Gallery */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            Product Gallery
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {product.images.map((image, index) => (
              <div 
                key={index}
                className="relative overflow-hidden rounded-xl shadow-[var(--shadow-soft)] card-hover group"
              >
                <img
                  src={image}
                  alt={`${product.title} - Image ${index + 1}`}
                  className="w-full h-40 sm:h-44 md:h-48 object-cover transition-transform duration-[var(--transition-slow)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-[var(--transition-fast)]"></div>
                <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-[var(--transition-fast)]">
                  <p className="text-white text-xs font-medium bg-black/50 backdrop-blur-sm rounded px-2 py-1">
                    {product.title.includes('Laces') ? `Lace Pattern ${index + 1}` : 
                     product.title.includes('Elastics') ? `Elastic Type ${index + 1}` :
                     product.title.includes('Threads') ? `Thread Color ${index + 1}` :
                     product.title.includes('Accessories') ? `Accessory ${index + 1}` :
                     `Product ${index + 1}`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary/5 to-accent-orange/5 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Interested in {product.title}?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Contact us for detailed specifications, pricing, and bulk order information. 
            We're here to help you find the perfect materials for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleInquiry}
              className="btn-accent inline-flex items-center gap-2"
            >
              <Mail size={20} />
              Send Inquiry
            </button>
            
            <button
              onClick={() => navigate('/#contact')}
              className="btn-outline inline-flex items-center gap-2"
            >
              Contact Us
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetail;
