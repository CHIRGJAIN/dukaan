import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' }
  ];

  const productCategories = [
    'Elastic Bands',
    'Laces & Trims',
    'Sewing Threads',
    'Tailoring Accessories',
    'Custom Solutions'
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4 text-primary">
              Nandi Impex
            </h3>
            <p className="text-background/80 mb-4 leading-relaxed">
              Your trusted partner in tailoring materials since generations. 
              Quality products, exceptional service, and customer satisfaction are our priorities.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={16} className="text-accent-orange" />
                <span>Noida Sector-68, Uttar Pradesh, India</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock size={16} className="text-accent-orange" />
                <span>Mon-Sat: 9AM-6PM</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-background">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-background/80 hover:text-accent-orange transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-background">
              Our Products
            </h4>
            <ul className="space-y-2">
              {productCategories.map((category) => (
                <li key={category}>
                  <span className="text-background/80 text-sm">
                    {category}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-background">
              Contact Info
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Mail size={16} className="text-accent-orange mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <div className="text-background/80">nandiimpex3274@gmail.com</div>
                  <div className="text-background/60">Business Inquiries</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Phone size={16} className="text-accent-orange mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <div className="text-background/80">+91 9911302555</div>
                  <div className="text-background/60">Business Inquiries</div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-6">
              <a 
                href="#contact"
                className="inline-flex items-center gap-2 bg-accent-orange text-accent-orange-foreground px-4 py-2 rounded-lg font-medium text-sm hover:bg-accent-orange/90 transition-colors"
              >
                Get Quote
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-background/60">
              © {currentYear} Nandi Impex. All rights reserved.
            </div>
            
            <div className="text-sm text-background/60">
              Tailoring Materials Supplier | Noida Sector-68, UP, India
            </div>
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-xs text-background/50">
              Keywords: Tailoring Materials Supplier in Noida | Elastics and Laces Wholesale India | 
              Sewing Threads | Tailoring Accessories | Garment Manufacturing Supplies
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;