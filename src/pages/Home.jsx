import { Link } from 'react-router-dom';
import { Dumbbell, Flame, Activity, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="container hero-content animate-fade-in">
                    <h1 className="hero-title">
                        BUILD <span className="highlight">MUSCLE</span><br />
                        BURN <span className="highlight">FAT</span><br />
                        LIVE <span className="highlight">STRONG</span>
                    </h1>
                    <p className="hero-subtitle">
                        Professional guidance for your transformation journey.
                        Join Maxx Fitness today.
                    </p>
                    <div className="hero-actions">
                        <Link to="/signup" className="btn btn-primary">Start Your Journey</Link>
                        <Link to="/about" className="btn btn-outline">Learn More</Link>
                    </div>
                </div>
            </section>

            {/* Programs Section */}
            <section className="section programs">
                <div className="container">
                    <h2 className="section-title">Our Programs</h2>
                    <div className="programs-grid">
                        <div className="program-card">
                            <Dumbbell size={48} className="program-icon" />
                            <h3>Muscle Building</h3>
                            <p>Increase muscle mass, strength, and body definition with our structured 6-day programs.</p>
                            <Link to="/signup" className="card-link">Start Training <ArrowRight size={16} /></Link>
                        </div>

                        <div className="program-card">
                            <Flame size={48} className="program-icon" />
                            <h3>Fat Loss</h3>
                            <p>Reduce body fat, burn calories, and improve stamina with high-intensity cardio and core workouts.</p>
                            <Link to="/signup" className="card-link">Start Training <ArrowRight size={16} /></Link>
                        </div>

                        <div className="program-card">
                            <Activity size={48} className="program-icon" />
                            <h3>Body Recomposition</h3>
                            <p>The perfect balance: Burn fat while maintaining lean muscle mass for an athletic physique.</p>
                            <Link to="/signup" className="card-link">Start Training <ArrowRight size={16} /></Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="section cta">
                <div className="container cta-content">
                    <h2>Ready to Transform?</h2>
                    <p>Join our community and get access to professional workout plans and diet charts.</p>
                    <Link to="/signup" className="btn btn-primary">Join Now</Link>
                </div>
            </section>

            <style>{`
        .hero {
          height: 90vh;
          position: relative;
          display: flex;
          align-items: center;
          /* Background Image Placeholder - would normally be an image */
          background: url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop') no-repeat center center/cover;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.7);
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          width: 100%;
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }

        .highlight {
          color: var(--primary);
        }

        .hero-subtitle {
          font-size: 1.5rem;
          color: var(--text-dim);
          margin-bottom: 2.5rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .hero-actions {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
        }

        .section {
          padding: 6rem 0;
        }

        .programs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .program-card {
          background: var(--card-bg);
          padding: 2.5rem;
          border-radius: 12px;
          text-align: center;
          transition: var(--transition);
          border: 1px solid transparent;
        }

        .program-card:hover {
          transform: translateY(-10px);
          border-color: var(--primary);
          box-shadow: 0 10px 30px rgba(244, 208, 63, 0.1);
        }

        .program-icon {
          color: var(--primary);
          margin-bottom: 1.5rem;
        }

        .program-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }

        .program-card p {
          color: var(--text-dim);
          margin-bottom: 2rem;
        }

        .card-link {
          color: var(--primary);
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .cta {
          background: linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1540497077202-7c8a336fc6d8?q=80&w=2070&auto=format&fit=crop') no-repeat center center/cover;
          text-align: center;
        }

        .cta-content h2 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .cta-content p {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          color: var(--text-light);
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .hero-subtitle {
            font-size: 1.1rem;
          }
        }
      `}</style>
        </div>
    );
};

export default Home;
