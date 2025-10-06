import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card text-fg border-t border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <span className="font-bold text-lg">هـ</span>
              </div>
              <span className="text-xl font-bold">هدومك</span>
            </div>
            <p className="text-muted mb-4">
              Premium quality t-shirts for everyone. Comfort meets style in every piece we create.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted hover:text-fg transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted hover:text-fg transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted hover:text-fg transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-muted hover:text-fg transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-muted hover:text-fg transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-muted hover:text-fg transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted hover:text-fg transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-muted hover:text-fg transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-muted hover:text-fg transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-muted hover:text-fg transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-muted hover:text-fg transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-muted">
                <MapPin className="w-5 h-5" />
                <span>123 Fashion St, NY 10001</span>
              </div>
              <div className="flex items-center space-x-3 text-muted">
                <Phone className="w-5 h-5" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-muted">
                <Mail className="w-5 h-5" />
                <span>support@hadoomak.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted text-sm">
            © 2025 هدومك. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-muted hover:text-fg text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-muted hover:text-fg text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;