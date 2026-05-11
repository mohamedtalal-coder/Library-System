import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-zinc-100 bg-white py-12 mt-20">
      <div className="max-w-full mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Left Side: Brand & Copyright */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <h2 className="text-xl font-bold font-heading text-zinc-900 tracking-tight">
              Book Haven
            </h2>
            <p className="text-zinc-400 text-sm font-body">
              © {currentYear} BookLibrary. Quiet productivity for every reader.
            </p>
          </div>

          {/* Right Side: Links */}
          <nav className="flex flex-wrap justify-center gap-6 md:gap-10">
            <Link className="text-zinc-500 hover:text-primary text-sm font-medium transition-colors" to="/privacy">
              Privacy Policy
            </Link>
            <Link className="text-zinc-500 hover:text-primary text-sm font-medium transition-colors" to="/terms">
              Terms of Service
            </Link>
            <Link className="text-zinc-500 hover:text-primary text-sm font-medium transition-colors" to="/contact">
              Contact Us
            </Link>
            <Link className="text-zinc-500 hover:text-primary text-sm font-medium transition-colors" to="/help">
              Help Center
            </Link>
          </nav>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;