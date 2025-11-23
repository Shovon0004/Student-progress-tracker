import { Link } from 'react-router-dom';
import { BookOpen, TrendingUp, Users, CheckSquare } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, var(--gradient-start) 0%, var(--gradient-end) 100%)' }}>
            <div className="container mx-auto px-4 py-20">
                <div className="text-center mb-16">
                    <h1 style={{
                        fontSize: '4rem',
                        fontWeight: '900',
                        color: 'white',
                        marginBottom: '1.5rem',
                        textShadow: '3px 3px 0px var(--primary-shadow)',
                        letterSpacing: '2px'
                    }}>
                        📚 Academic Tracker
                    </h1>
                    <p style={{
                        fontSize: '1.5rem',
                        color: 'white',
                        marginBottom: '3rem',
                        fontWeight: '600'
                    }}>
                        Track Your Academic Journey with Style!
                    </p>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/register" className="hero-btn hero-btn-primary">
                            Get Started
                        </Link>
                        <Link to="/login" className="hero-btn hero-btn-secondary">
                            Log In
                        </Link>
                    </div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '30px',
                    marginTop: '80px'
                }}>
                    <FeatureCard
                        icon={<TrendingUp size={40} />}
                        title="Performance Tracking"
                        description="Monitor your academic progress with detailed analytics and insights"
                    />
                    <FeatureCard
                        icon={<BookOpen size={40} />}
                        title="Digital Library"
                        description="Access and share study materials with your classmates"
                    />
                    <FeatureCard
                        icon={<Users size={40} />}
                        title="Parental Access"
                        description="Parents can track their child's academic performance"
                    />
                    <FeatureCard
                        icon={<CheckSquare size={40} />}
                        title="Task Management"
                        description="Organize your assignments and never miss a deadline"
                    />
                </div>
            </div>

            <style jsx>{`
                .hero-btn {
                    padding: 15px 40px;
                    border-radius: 12px;
                    font-size: 18px;
                    font-weight: 800;
                    text-decoration: none;
                    border: 3px solid var(--primary-border);
                    box-shadow: 4px 4px 0px 0px var(--primary-shadow);
                    transition: all 0.3s ease;
                    display: inline-block;
                }

                .hero-btn-primary {
                    background: var(--primary-button);
                    color: white;
                }

                .hero-btn-secondary {
                    background: white;
                    color: var(--primary-border);
                }

                .hero-btn:hover {
                    transform: translateY(4px);
                    box-shadow: 2px 2px 0px 0px var(--primary-shadow);
                }

                .hero-btn:active {
                    transform: translateY(6px);
                    box-shadow: 1px 1px 0px 0px var(--primary-shadow);
                }
            `}</style>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <div style={{
        background: 'var(--primary-bg)',
        border: '3px solid var(--primary-border)',
        borderRadius: '20px',
        padding: '30px',
        boxShadow: '4px 5px 0px 1px var(--primary-shadow)',
        transition: 'all 0.3s ease',
        cursor: 'pointer'
    }}
        onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)';
            e.currentTarget.style.boxShadow = '6px 7px 0px 1px var(--primary-shadow)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '4px 5px 0px 1px var(--primary-shadow)';
        }}>
        <div style={{
            width: '70px',
            height: '70px',
            background: 'var(--primary-button)',
            borderRadius: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
            border: '2px solid var(--primary-border)',
            boxShadow: '2px 2px 0px 0px var(--primary-shadow)',
            color: 'white'
        }}>
            {icon}
        </div>
        <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '800',
            color: 'var(--primary-border)',
            marginBottom: '12px'
        }}>
            {title}
        </h3>
        <p style={{
            color: '#666',
            fontSize: '1rem',
            lineHeight: '1.6',
            fontWeight: '500'
        }}>
            {description}
        </p>
    </div>
);

export default Home;
