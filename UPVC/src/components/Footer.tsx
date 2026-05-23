import { Link } from "react-router-dom";

export default function Footer() {
  const logo = import.meta.env.BASE_URL + "logo.svg";
  return (
    <footer className="bg-anthracite text-white mt-8">
      <div className="container grid md:grid-cols-3 gap-6 py-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img src={logo} alt="Company logo" className="h-8 w-8" />
            <span className="font-semibold">S.V.S Products</span>
          </div>
          <p className="text-sm opacity-90">
            Opp Delhi Public School, Diwancheruvu, Rajanagaram Mandal, Rajamahendravaram.<br />
            Email: svsproducts768@gmail.com<br />
            Phone: 9949575707
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1">
            <li><Link to="/products" className="hover:text-accent-soft">Products</Link></li>
            <li><Link to="/specs" className="hover:text-accent-soft">Technical Specs</Link></li>
            <li><Link to="/gallery" className="hover:text-accent-soft">Gallery</Link></li>
            <li><Link to="/quote" className="hover:text-accent-soft">Quote Calculator</Link></li>
            <li><Link to="/contact" className="hover:text-accent-soft">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Follow</h4>
          <div className="flex gap-3">
            <a href="#" aria-label="Facebook" className="hover:text-accent-soft">Fb</a>
            <a href="#" aria-label="Instagram" className="hover:text-accent-soft">Ig</a>
            <a href="#" aria-label="LinkedIn" className="hover:text-accent-soft">Ln</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div className="container py-3 text-xs opacity-80">
          © {new Date().getFullYear()} S.V.S Products. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
