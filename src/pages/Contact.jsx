import { Phone, MapPin, Mail } from 'lucide-react';

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="container">
                <h1 className="section-title">Get in Touch</h1>

                <div className="contact-container">
                    <div className="contact-info">
                        <h2>Contact Details</h2>
                        <div className="info-item">
                            <Phone className="icon-gold" size={24} />
                            <div>
                                <h3>Phone</h3>
                                <p>7401119997</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <MapPin className="icon-gold" size={24} />
                            <div>
                                <h3>Location</h3>
                                <p>
                                    NO:122/42, SS Complex,<br />
                                    Thiruneermalai Road,<br />
                                    Kadaperi West, Tambaram,<br />
                                    Chennai – 600045
                                </p>
                            </div>
                        </div>

                        <div className="info-item">
                            <Mail className="icon-gold" size={24} />
                            <div>
                                <h3>Email</h3>
                                <p>support@maxxfitness.com</p>
                            </div>
                        </div>
                    </div>

                    <div className="map-container">
                        {/* Embed Google Map Placeholder */}
                        <div className="map-frame">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.586616428616!2d80.1171813!3d12.924976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525f70a7b4b3b1%3A0x4b7b3b3b3b3b3b3b!2sTambaram!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Google Map"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .contact-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          margin-bottom: 4rem;
        }

        .contact-info {
           background: var(--card-bg);
           padding: 2.5rem;
           border-radius: 12px;
        }

        .contact-info h2 {
           color: var(--primary);
           margin-bottom: 2rem;
        }

        .info-item {
           display: flex;
           gap: 1.5rem;
           margin-bottom: 2rem;
           align-items: flex-start;
        }

        .info-item h3 {
           font-size: 1.1rem;
           margin-bottom: 0.5rem;
           color: var(--text-light);
        }

        .info-item p {
           color: var(--text-dim);
           line-height: 1.6;
        }

        .map-container {
           min-height: 400px;
           background: #333;
           border-radius: 12px;
           overflow: hidden;
        }
        
        .map-frame {
           width: 100%;
           height: 100%;
        }

        .icon-gold {
           color: var(--primary);
           min-width: 24px;
        }

        @media (max-width: 768px) {
           .contact-container {
              grid-template-columns: 1fr;
           }
        }
      `}</style>
        </div>
    );
};

export default Contact;
