import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'STUDENT',
        className: '',
        section: '',
        rollNumber: '',
        uniqueRollNumber: '',
        subject: '',
        sections: '',
        studentId: '',
        studentRollNumber: ''
    });
    const { register } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(formData);
            navigate('/');
        } catch (err) {
            setError('Registration failed. Please try again.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-10" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <div className="form-container">
                <div className="form-area">
                    <p className="form-title">SIGN UP</p>
                    {error && <p className="error-message">{error}</p>}
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="sub-title" htmlFor="name">Name</label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                className="form-style"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="sub-title" htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                className="form-style"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="sub-title" htmlFor="password">Password</label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                className="form-style"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="sub-title" htmlFor="role">Role</label>
                            <select
                                id="role"
                                name="role"
                                className="form-style"
                                value={formData.role}
                                onChange={handleChange}
                            >
                                <option value="STUDENT">Student</option>
                                <option value="TEACHER">Teacher</option>
                                <option value="PARENT">Parent</option>
                            </select>
                        </div>

                        {formData.role === 'STUDENT' && (
                            <>
                                <div className="form-group">
                                    <label className="sub-title" htmlFor="className">Class</label>
                                    <input
                                        id="className"
                                        type="text"
                                        name="className"
                                        placeholder="e.g., 10"
                                        className="form-style"
                                        value={formData.className}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="sub-title" htmlFor="section">Section</label>
                                    <input
                                        id="section"
                                        type="text"
                                        name="section"
                                        placeholder="e.g., A"
                                        className="form-style"
                                        value={formData.section}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="sub-title" htmlFor="rollNumber">Class Roll Number</label>
                                    <input
                                        id="rollNumber"
                                        type="text"
                                        name="rollNumber"
                                        placeholder="e.g., 15"
                                        className="form-style"
                                        value={formData.rollNumber}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="sub-title" htmlFor="uniqueRollNumber">Unique Roll Number</label>
                                    <input
                                        id="uniqueRollNumber"
                                        type="text"
                                        name="uniqueRollNumber"
                                        placeholder="e.g., 2024-STU-001"
                                        className="form-style"
                                        value={formData.uniqueRollNumber}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </>
                        )}

                        {formData.role === 'TEACHER' && (
                            <>
                                <div className="form-group">
                                    <label className="sub-title" htmlFor="subject">Subject</label>
                                    <input
                                        id="subject"
                                        type="text"
                                        name="subject"
                                        placeholder="e.g., Mathematics"
                                        className="form-style"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="sub-title" htmlFor="sections">Sections (comma-separated)</label>
                                    <input
                                        id="sections"
                                        type="text"
                                        name="sections"
                                        placeholder="e.g., 10-A,10-B,11-A"
                                        className="form-style"
                                        value={formData.sections}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </>
                        )}

                        {formData.role === 'PARENT' && (
                            <div className="form-group">
                                <label className="sub-title" htmlFor="studentRollNumber">Student's Unique Roll Number</label>
                                <input
                                    id="studentRollNumber"
                                    type="text"
                                    name="studentRollNumber"
                                    placeholder="e.g., 2024-STU-001"
                                    className="form-style"
                                    value={formData.studentRollNumber}
                                    onChange={handleChange}
                                    required
                                />
                                <p className="helper-text">Enter your child's unique roll number</p>
                            </div>
                        )}

                        <div>
                            <button type="submit" className="form-btn">SIGN UP</button>
                            <p className="form-link-text">
                                Have an Account? <Link className="form-link" to="/login">Login Here!</Link>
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
                    width: 100%;
                    max-width: 500px;
                    margin: 0 auto;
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
                    width: 100%;
                    max-height: 90vh;
                    overflow-y: auto;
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
                    width: 100%;
                }

                .sub-title {
                    font-weight: 600;
                    margin: 5px 0;
                    color: #264143;
                    text-align: left;
                    width: 100%;
                }

                .form-group {
                    display: flex;
                    flex-direction: column;
                    align-items: baseline;
                    margin: 10px 0;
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

                .helper-text {
                    font-size: 12px;
                    color: #666;
                    margin-top: 5px;
                    text-align: left;
                }

                /* Scrollbar styling */
                .form-area::-webkit-scrollbar {
                    width: 8px;
                }

                .form-area::-webkit-scrollbar-track {
                    background: #f1f1f1;
                    border-radius: 10px;
                }

                .form-area::-webkit-scrollbar-thumb {
                    background: #E99F4C;
                    border-radius: 10px;
                }

                .form-area::-webkit-scrollbar-thumb:hover {
                    background: #DE5499;
                }
            `}</style>
        </div>
    );
};

export default Register;
