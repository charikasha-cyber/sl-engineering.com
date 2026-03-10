import { Link } from "react-router-dom";
import { Anchor, Mail, Phone, MapPin, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-accent p-2 rounded-sm">
                <Anchor className="h-5 w-5 text-white" />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight uppercase">
                MarineTrade
              </span>
            </Link>
            <p className="text-primary-foreground/70 text-sm">
              Global B2B marketplace for marine equipment and ship spare parts. 
              Connect with verified suppliers worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-bold uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/suppliers" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Supplier Directory
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Browse Categories
                </Link>
              </li>
              <li>
                <Link to="/rfqs" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Latest RFQs
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Subscription Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* For Business */}
          <div>
            <h3 className="font-heading text-lg font-bold uppercase tracking-wider mb-4">
              For Business
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/register" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Register as Supplier
                </Link>
              </li>
              <li>
                <Link to="/create-rfq" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Post an RFQ
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Premium Features
                </Link>
              </li>
              <li>
                <span className="text-primary-foreground/70">
                  Advertise With Us
                </span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-lg font-bold uppercase tracking-wider mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <Mail className="h-4 w-4" />
                <span>contact@marinetrade.pro</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2 text-primary-foreground/70">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>Singapore • Rotterdam • Hamburg</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © 2024 MarineTrade Pro. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <span className="text-primary-foreground/60 hover:text-primary-foreground cursor-pointer">
              Privacy Policy
            </span>
            <span className="text-primary-foreground/60 hover:text-primary-foreground cursor-pointer">
              Terms of Service
            </span>
            <span className="text-primary-foreground/60 hover:text-primary-foreground cursor-pointer">
              Cookie Policy
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
