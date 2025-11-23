// Reusable styled components for the colorful theme

export const Card = ({ children, className = '', style = {}, hover = false }) => (
    <div
        className={`glass-card ${hover ? 'card-hover' : ''} ${className}`}
        style={style}
    >
        {children}
    </div>
);

export const Button = ({ children, onClick, type = 'button', variant = 'primary', className = '', disabled = false }) => {
    const baseStyle = {
        padding: '12px 24px',
        borderRadius: '10px',
        fontWeight: '800',
        border: '2px solid var(--primary-border)',
        boxShadow: '3px 3px 0px 0px var(--primary-shadow)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.3s ease',
        opacity: disabled ? 0.5 : 1
    };

    const variants = {
        primary: {
            background: 'var(--primary-button)',
            color: 'white'
        },
        secondary: {
            background: 'white',
            color: 'var(--primary-border)'
        },
        success: {
            background: '#10b981',
            color: 'white'
        },
        danger: {
            background: '#ef4444',
            color: 'white'
        }
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={className}
            style={{ ...baseStyle, ...variants[variant] }}
            onMouseEnter={(e) => {
                if (!disabled) {
                    e.currentTarget.style.transform = 'translateY(2px)';
                    e.currentTarget.style.boxShadow = '2px 2px 0px 0px var(--primary-shadow)';
                }
            }}
            onMouseLeave={(e) => {
                if (!disabled) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '3px 3px 0px 0px var(--primary-shadow)';
                }
            }}
        >
            {children}
        </button>
    );
};

export const Input = ({ label, ...props }) => (
    <div style={{ marginBottom: '15px' }}>
        {label && (
            <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: 'var(--primary-border)'
            }}>
                {label}
            </label>
        )}
        <input
            {...props}
            className="input-field"
            style={{ width: '100%' }}
        />
    </div>
);

export const Select = ({ label, children, ...props }) => (
    <div style={{ marginBottom: '15px' }}>
        {label && (
            <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: 'var(--primary-border)'
            }}>
                {label}
            </label>
        )}
        <select
            {...props}
            className="input-field"
            style={{ width: '100%' }}
        >
            {children}
        </select>
    </div>
);

export const TextArea = ({ label, ...props }) => (
    <div style={{ marginBottom: '15px' }}>
        {label && (
            <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: 'var(--primary-border)'
            }}>
                {label}
            </label>
        )}
        <textarea
            {...props}
            className="input-field"
            style={{ width: '100%', minHeight: '100px', resize: 'vertical' }}
        />
    </div>
);

export const PageContainer = ({ children }) => (
    <div style={{
        minHeight: 'calc(100vh - 80px)',
        padding: '30px',
        maxWidth: '1400px',
        margin: '0 auto'
    }}>
        {children}
    </div>
);

export const PageTitle = ({ children }) => (
    <h1 style={{
        fontSize: '2.5rem',
        fontWeight: '900',
        color: 'white',
        marginBottom: '30px',
        textShadow: '3px 3px 0px var(--primary-shadow)',
        letterSpacing: '1px'
    }}>
        {children}
    </h1>
);

export const SectionTitle = ({ children }) => (
    <h2 style={{
        fontSize: '1.8rem',
        fontWeight: '800',
        color: 'var(--primary-border)',
        marginBottom: '20px'
    }}>
        {children}
    </h2>
);
