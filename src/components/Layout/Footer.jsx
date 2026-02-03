import { Phone, MapPin, Clock } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-section brand">
                    <h2 className="footer-logo">MAXX FITNESS</h2>
                    <p>Build Muscle • Burn Fat • Live Strong</p>
                </div>

                <div className="footer-section contact">
                    <h3>Contact Us</h3>
                    <div className="contact-item">
                        <Phone size={18} color="var(--primary)" />
                        <span>7401119997</span>
                    </div>
                    <div className="contact-item">
                        <MapPin size={18} color="var(--primary)" />
                        <span>NO:122/42, SS Complex, Thiruneermalai Road, Kadaperi West, Tambaram, Chennai – 600045</span>
                    </div>
                </div>

                <div className="footer-section hours">
                    <h3>Gym Timing</h3>
                    <div className="contact-item">
                        <Clock size={18} color="var(--primary)" />
                        <span>Morning: 5:00 AM – 10:00 PM</span>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Maxx Fitness. All rights reserved.</p>
            </div>

            <style>{`
        .footer {
          background-color: #0A0A0A;
          padding: 4rem 0 0;
          margin-top: auto;
          border-top: 1px solid #333;
        }

        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
          padding-bottom: 3rem;
        }

        .footer-logo {
          color: var(--primary);
          font-size: 1.8rem;
          margin-bottom: 1rem;
        }

        .footer-section h3 {
          color: var(--text-light);
          margin-bottom: 1.5rem;
          font-size: 1.2rem;
          border-left: 3px solid var(--primary);
          padding-left: 10px;
        }

        .contact-item {
          display: flex;
          gap: 12px;
          margin-bottom: 1rem;
          color: var(--text-dim);
          align-items: flex-start;
        }

        .footer-bottom {
          background-color: #000;
          text-align: center;
          padding: 1.5rem;
          color: #555;
          font-size: 0.9rem;
        }
      `}</style>
        </footer>
    );
};

export default Footer;
