import { Users, Award, Globe, Heart } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Users,
      title: "Family Legacy",
      description: "Continuing the family tradition of excellence in tailoring materials for generations."
    },
    {
      icon: Award,
      title: "Decades of Trust",
      description: "Built a reputation for quality and reliability in the tailoring materials industry over generations."
    },
    {
      icon: Globe,
      title: "Wide Reach",
      description: "Delhi based now shifted to Noida Sector-68, serving customers across India with comprehensive distribution."
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Our family values translate into genuine care for every customer's business success and satisfaction."
    }
  ];

  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Story
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A legacy of trust, quality, and innovation in tailoring materials
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              <span className="text-primary">Seven Decades</span> of <span className="text-accent-orange">Excellence</span>
            </h3>
            
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                With over <strong>70 years of experience</strong> in the textile and tailoring materials industry, 
                we have built a reputation for quality, trust, and consistency. Our wide range of products— 
                including elastics, laces, threads, and accessories—caters to the needs of tailors, 
                garment manufacturers, and businesses across India.
              </p>
              
              <p className="text-primary font-medium">
                Driven by decades of expertise, we remain committed to delivering premium materials 
                that support creativity, precision, and craftsmanship.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="p-6 bg-card rounded-xl shadow-[var(--shadow-soft)] card-hover"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">70+</div>
            <div className="text-muted-foreground">Years Experience</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-accent-orange mb-2">1000+</div>
            <div className="text-muted-foreground">Happy Customers</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50+</div>
            <div className="text-muted-foreground">Product Varieties</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-accent-orange mb-2">24/7</div>
            <div className="text-muted-foreground">Customer Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;