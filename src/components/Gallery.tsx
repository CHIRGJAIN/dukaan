import { useState } from 'react';
import { X } from 'lucide-react';
import heroImage from '@/assets/hero-tailoring-materials.jpg';
import elasticsImage from '@/assets/product-elastics.jpg';
import lacesImage from '@/assets/product-laces.jpg';
import threadsImage from '@/assets/product-threads.jpg';
import accessoriesImage from '@/assets/product-accessories.jpg';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: heroImage,
      alt: "Premium tailoring materials collection",
      title: "Material Collection"
    },
    {
      src: elasticsImage,
      alt: "Various elastic bands and ribbons",
      title: "Elastic Bands"
    },
    {
      src: lacesImage,
      alt: "Beautiful laces and decorative trims",
      title: "Laces & Trims"
    },
    {
      src: threadsImage,
      alt: "Colorful sewing threads collection",
      title: "Sewing Threads"
    },
    {
      src: accessoriesImage,
      alt: "Tailoring tools and accessories",
      title: "Accessories"
    },
    {
      src: heroImage,
      alt: "Quality materials showcase",
      title: "Quality Showcase"
    }
  ];

  return (
    <section id="gallery" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Gallery
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our extensive collection of premium tailoring materials and see the quality that sets us apart
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-[var(--shadow-soft)] card-hover cursor-pointer"
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-[var(--transition-slow)] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-[var(--transition-normal)]"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-[var(--transition-normal)] opacity-0 group-hover:opacity-100">
                <h3 className="text-lg font-semibold">{image.title}</h3>
                <p className="text-sm text-white/80">Click to view larger</p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for larger image view */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-[90vh] w-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-accent-orange transition-colors"
              >
                <X size={32} />
              </button>
              <img
                src={selectedImage}
                alt="Gallery image"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
          </div>
        )}

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="p-6 bg-card rounded-xl shadow-[var(--shadow-soft)]">
            <div className="text-2xl md:text-3xl font-bold text-primary mb-2">50+</div>
            <div className="text-muted-foreground">Product Categories</div>
          </div>
          <div className="p-6 bg-card rounded-xl shadow-[var(--shadow-soft)]">
            <div className="text-2xl md:text-3xl font-bold text-accent-orange mb-2">200+</div>
            <div className="text-muted-foreground">Color Options</div>
          </div>
          <div className="p-6 bg-card rounded-xl shadow-[var(--shadow-soft)]">
            <div className="text-2xl md:text-3xl font-bold text-primary mb-2">15+</div>
            <div className="text-muted-foreground">Material Types</div>
          </div>
          <div className="p-6 bg-card rounded-xl shadow-[var(--shadow-soft)]">
            <div className="text-2xl md:text-3xl font-bold text-accent-orange mb-2">100%</div>
            <div className="text-muted-foreground">Quality Guaranteed</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;