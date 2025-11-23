import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError('Invalid email or password');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <div className="form-container">
                <div className="form-area">
                    <p className="form-title">LOGIN</p>
                    {error && <p className="error-message">{error}</p>}
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="sub-title" htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                className="form-style"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="sub-title" htmlFor="password">Password</label>
                            <input
                                id="password"
                                type="password"
                                placeholder="Enter your password"
                                className="form-style"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <button type="submit" className="form-btn">LOGIN</button>
                            <p className="form-link-text">
                                Don't have an account? <Link className="form-link" to="/register">Sign Up Here!</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>

            <style jsx>{`
                .form-container {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: column;
                    text-align: center;
                }

                .form-area {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex-direction: column;
                    background-color: #EDDCD9;
                    padding: 40px 30px;
                    border: 2px solid #264143;
                    border-radius: 20px;
                    box-shadow: 3px 4px 0px 1px #E99F4C;
                    min-width: 400px;
                }

                .form-title {
                    color: #264143;
                    font-weight: 900;
                    font-size: 1.8em;
                    margin: 0 0 20px 0;
                }

                .error-message {
                    color: #dc2626;
                    background-color: #fee2e2;
                    padding: 10px;
                    border-radius: 8px;
                    margin-bottom: 15px;
                    font-weight: 600;
                }

                .sub-title {
                    font-weight: 600;
                    margin: 5px 0;
                    color: #264143;
                }

                .form-group {
                    display: flex;
                    flex-direction: column;
                    align-items: baseline;
                    margin: 15px 0;
                    width: 100%;
                }

                .form-style {
                    outline: none;
                    border: 2px solid #264143;
                    box-shadow: 3px 4px 0px 1px #E99F4C;
                    width: 100%;
                    padding: 12px 15px;
                    border-radius: 8px;
                    font-size: 15px;
                    background-color: white;
                    transition: all 0.3s ease;
                }

                .form-style:focus {
                    transform: translateY(4px);
                    box-shadow: 1px 2px 0px 0px #E99F4C;
                }

                .form-btn {
                    padding: 15px;
                    margin: 25px 0 15px 0;
                    width: 100%;
                    font-size: 16px;
                    background: #DE5499;
                    border: 2px solid #264143;
                    border-radius: 10px;
                    font-weight: 800;
                    color: white;
                    box-shadow: 3px 3px 0px 0px #E99F4C;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .form-btn:hover {
                    opacity: 0.9;
                    transform: translateY(2px);
                    box-shadow: 2px 2px 0px 0px #E99F4C;
                }

                .form-btn:active {
                    transform: translateY(4px);
                    box-shadow: 1px 1px 0px 0px #E99F4C;
                }

                .form-link-text {
                    color: #264143;
                    margin: 10px 0;
                }

                .form-link {
                    font-weight: 800;
                    color: #DE5499;
                    text-decoration: none;
                    padding: 5px;
                    transition: opacity 0.3s ease;
                }

                .form-link:hover {
                    opacity: 0.8;
                    text-decoration: underline;
                }
            `}</style>
        </div>
    );
};

export default Login;
