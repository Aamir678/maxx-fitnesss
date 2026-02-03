import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        goal: '',
        level: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSelection = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (step < 3) {
            setStep(step + 1);
        } else {
            // Simulate signup and save to localStorage for demo
            localStorage.setItem('userGoal', formData.goal);
            localStorage.setItem('userLevel', formData.level);
            navigate('/dashboard');
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <h1 className="auth-title">Join Maxx Fitness</h1>

                {/* Progress Steps */}
                <div className="steps-indicator">
                    <div className={`step ${step >= 1 ? 'active' : ''}`}>1</div>
                    <div className="line"></div>
                    <div className={`step ${step >= 2 ? 'active' : ''}`}>2</div>
                    <div className="line"></div>
                    <div className={`step ${step >= 3 ? 'active' : ''}`}>3</div>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {step === 1 && (
                        <div className="step-content animate-fade-in">
                            <h3 className="section-subtitle">Create Account</h3>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    name="name" type="text" required
                                    value={formData.name} onChange={handleChange}
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    name="email" type="email" required
                                    value={formData.email} onChange={handleChange}
                                    placeholder="john@example.com"
                                />
                            </div>
                            <div className="form-group">
                                <label>Password</label>
                                <input
                                    name="password" type="password" required
                                    value={formData.password} onChange={handleChange}
                                    placeholder="Create a password"
                                />
                            </div>
                            <button type="submit" className="btn btn-primary full-width">Next</button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="step-content animate-fade-in">
                            <h3 className="section-subtitle">Choose Your Goal</h3>
                            <div className="options-grid">
                                {[
                                    { id: 'muscle', label: 'Muscle Building', icon: '💪' },
                                    { id: 'fatloss', label: 'Fat Loss', icon: '🔥' },
                                    { id: 'combined', label: 'Fat Loss + Muscle', icon: '🔁' }
                                ].map(opt => (
                                    <div
                                        key={opt.id}
                                        className={`option-card ${formData.goal === opt.id ? 'selected' : ''}`}
                                        onClick={() => handleSelection('goal', opt.id)}
                                    >
                                        <span className="opt-icon">{opt.icon}</span>
                                        <span className="opt-label">{opt.label}</span>
                                    </div>
                                ))}
                            </div>
                            <button
                                type="submit"
                                className="btn btn-primary full-width"
                                disabled={!formData.goal}
                            >
                                Next
                            </button>
                            <button type="button" className="btn btn-text" onClick={() => setStep(1)}>Back</button>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="step-content animate-fade-in">
                            <h3 className="section-subtitle">Select Fitness Level</h3>
                            <div className="options-grid">
                                {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                                    <div
                                        key={level}
                                        className={`option-card ${formData.level === level ? 'selected' : ''}`}
                                        onClick={() => handleSelection('level', level)}
                                    >
                                        <span className="opt-label">{level}</span>
                                    </div>
                                ))}
                            </div>
                            <button
                                type="submit"
                                className="btn btn-primary full-width"
                                disabled={!formData.level}
                            >
                                Complete Sign Up
                            </button>
                            <button type="button" className="btn btn-text" onClick={() => setStep(2)}>Back</button>
                        </div>
                    )}
                </form>

                {step === 1 && (
                    <div className="auth-footer">
                        <p>Already have an account? <Link to="/login">Login</Link></p>
                    </div>
                )}
            </div>

            <style>{`
                .auth-page {
                    min-height: 80vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem;
                }

                .auth-container {
                    background-color: var(--card-bg);
                    padding: 2.5rem;
                    border-radius: 12px;
                    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
                    width: 100%;
                    max-width: 450px;
                    border: 1px solid #333;
                }

                .auth-title {
                    text-align: center;
                    margin-bottom: 2rem;
                    font-size: 2rem;
                    color: var(--primary);
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                .steps-indicator {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 2.5rem;
                }

                .step {
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    background: #333;
                    color: #888;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 700;
                    font-size: 1rem;
                    transition: var(--transition);
                    border: 2px solid #333;
                }

                .step.active {
                    background: var(--primary);
                    color: var(--dark-bg);
                    border-color: var(--primary);
                    box-shadow: 0 0 10px rgba(244, 208, 63, 0.4);
                }

                .line {
                    width: 50px;
                    height: 2px;
                    background: #444;
                    margin: 0 8px;
                }

                .section-subtitle {
                    text-align: center;
                    margin-bottom: 1.5rem;
                    color: var(--text-light);
                    font-size: 1.2rem;
                    font-weight: 500;
                }

                .form-group {
                    margin-bottom: 1.5rem;
                    text-align: left;
                }

                .form-group label {
                    display: block;
                    margin-bottom: 0.5rem;
                    color: var(--text-dim);
                    font-size: 0.9rem;
                    font-weight: 500;
                }

                .form-group input {
                    width: 100%;
                    padding: 12px 16px;
                    background-color: #121212;
                    border: 1px solid #333;
                    border-radius: 6px;
                    color: white;
                    font-size: 1rem;
                    transition: var(--transition);
                }

                .form-group input:focus {
                    border-color: var(--primary);
                    outline: none;
                    box-shadow: 0 0 0 2px rgba(244, 208, 63, 0.1);
                }

                .full-width {
                    width: 100%;
                    margin-top: 1rem;
                    font-size: 1rem;
                    padding: 14px;
                }

                .options-grid {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                    margin-bottom: 2rem;
                }

                .option-card {
                    background: #2A2A2A;
                    padding: 1rem 1.5rem;
                    border-radius: 8px;
                    border: 2px solid transparent;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    transition: var(--transition);
                }

                .option-card:hover {
                    background: #333;
                    transform: translateY(-2px);
                }

                .option-card.selected {
                    border-color: var(--primary);
                    background: rgba(244, 208, 63, 0.05);
                }

                .opt-icon {
                    font-size: 1.8rem;
                }

                .opt-label {
                    font-weight: 600;
                    color: var(--text-light);
                }

                .btn-text {
                    background: none;
                    color: var(--text-dim);
                    width: 100%;
                    margin-top: 1rem;
                    font-size: 0.9rem;
                    text-decoration: underline;
                    text-underline-offset: 4px;
                }
                
                .btn-text:hover {
                    color: var(--primary);
                }

                .auth-footer {
                    margin-top: 2rem;
                    text-align: center;
                    color: var(--text-dim);
                    font-size: 0.9rem;
                }

                .auth-footer a {
                    color: var(--primary);
                    font-weight: 600;
                    margin-left: 0.5rem;
                }

                .auth-footer a:hover {
                    text-decoration: underline;
                }

                /* Animation for step transitions */
                .step-content {
                    animation: slideUp 0.4s ease-out;
                }

                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default Signup;
