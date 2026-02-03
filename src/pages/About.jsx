import { Clock, CheckCircle } from 'lucide-react';

const About = () => {
    return (
        <div className="about-page">
            <div className="container">
                <section className="section about-hero">
                    <h1 className="section-title">About Maxx Fitness</h1>
                    <p className="about-text">
                        Maxx Fitness is a professional fitness center dedicated to helping individuals achieve their health and body goals.
                        We offer structured workout programs and proper guidance for muscle building, fat loss, and body transformation.
                        Our programs are designed for beginners, intermediate, and advanced members to ensure safe, effective, and consistent results.
                    </p>
                </section>

                <section className="section timing-section">
                    <div className="timing-card">
                        <Clock size={48} className="icon-gold" />
                        <h2>Gym Timing</h2>
                        <p className="time-display">Morning: 5:00 AM – 10:00 PM</p>
                        <p className="sub-text">Open all days of the week</p>
                    </div>
                </section>

                <section className="section why-us">
                    <h2>Why Choose Us?</h2>
                    <div className="features-grid">
                        <div className="feature-item">
                            <CheckCircle className="icon-gold" />
                            <span>Structured Workout Programs</span>
                        </div>
                        <div className="feature-item">
                            <CheckCircle className="icon-gold" />
                            <span>Professional Guidance</span>
                        </div>
                        <div className="feature-item">
                            <CheckCircle className="icon-gold" />
                            <span>Diet & Nutrition Support</span>
                        </div>
                        <div className="feature-item">
                            <CheckCircle className="icon-gold" />
                            <span>Modern Equipment</span>
                        </div>
                        <div className="feature-item">
                            <CheckCircle className="icon-gold" />
                            <span>Beginner to Advanced Levels</span>
                        </div>
                        <div className="feature-item">
                            <CheckCircle className="icon-gold" />
                            <span>Safe & Results-Driven</span>
                        </div>
                    </div>
                </section>
            </div>

            <style>{`
        .about-text {
          font-size: 1.2rem;
          line-height: 1.8;
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
          color: var(--text-dim);
        }

        .timing-section {
          background-color: var(--card-bg);
          padding: 3rem;
          border-radius: 12px;
          text-align: center;
          margin-top: 2rem;
        }

        .timing-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .icon-gold {
          color: var(--primary);
        }

        .time-display {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-light);
        }

        .why-us {
          text-align: center;
        }

        .why-us h2 {
          font-size: 2rem;
          margin-bottom: 2rem;
          color: var(--primary);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          max-width: 900px;
          margin: 0 auto;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 1.1rem;
          background: rgba(255, 255, 255, 0.05);
          padding: 1rem;
          border-radius: 8px;
        }
      `}</style>
        </div>
    );
};

export default About;
