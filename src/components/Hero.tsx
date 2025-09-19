import { ArrowRight } from 'lucide-react';
import heroImage from '@/assets/hero-tailoring-materials.jpg';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center hero-gradient">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              <span className="text-primary">Nandi Impex</span>
              <br />
              <span className="text-2xl md:text-3xl lg:text-4xl font-normal text-muted-foreground">
                Trusted Partner in Tailoring Materials
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-4">
              Since Generations
            </p>
            
            <p className="text-lg text-foreground/80 mb-8 max-w-2xl">
              Your trusted supplier of premium elastics, laces, threads, and tailoring accessories. 
              Serving the industry with quality materials and exceptional service from Noida Sector-68, India.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="#products" 
                className="btn-primary inline-flex items-center justify-center gap-2"
              >
                Explore Products
                <ArrowRight size={20} />
              </a>
              
              <a 
                href="#contact" 
                className="btn-outline inline-flex items-center justify-center"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-large)]">
              <img
                src={heroImage}
                alt="Premium tailoring materials - elastics, laces, threads and accessories"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-orange/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;