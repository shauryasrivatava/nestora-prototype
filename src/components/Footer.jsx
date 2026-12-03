import { Link } from 'react-router-dom';
import Brand from './Brand';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__grid">
        <div>
          <Brand light />
          <p className="footer__tagline">Your whole lifestyle, delivered together. One subscription, one bill, one move-in day.</p>
        </div>
        <div className="footer__col">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/build">Build a package</Link>
          <Link to="/dashboard">My lifestyle</Link>
        </div>
        <div className="footer__col">
          <h4>What's included</h4>
          <span>Furnished flats</span>
          <span>Phones & laptops</span>
          <span>Bikes & cars</span>
        </div>
        <div className="footer__col">
          <h4>Service area</h4>
          <span>Bengaluru, India</span>
          <span>Koramangala · Indiranagar</span>
          <span>HSR · Whitefield · Jayanagar</span>
        </div>
      </div>
      <div className="shell footer__bottom">
        <span>© 2026 Nestora. Concept prototype.</span>
        <span>Demo only — prices are illustrative and no payments are taken.</span>
      </div>
    </footer>
  );
}
