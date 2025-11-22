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
        rollNumber: '',
        subject: '',
        studentId: ''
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
        <div className="min-h-screen flex items-center justify-center bg-gray-100 py-10">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Register</h2>
                {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700">Name</label>
                        <input
                            type="text"
                            name="name"
                            className="w-full p-2 border rounded mt-1"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700">Email</label>
                        <input
                            type="email"
                            name="email"
                            className="w-full p-2 border rounded mt-1"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700">Password</label>
                        <input
                            type="password"
                            name="password"
                            className="w-full p-2 border rounded mt-1"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700">Role</label>
                        <select
                            name="role"
                            className="w-full p-2 border rounded mt-1"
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
                            <div>
                                <label className="block text-gray-700">Class</label>
                                <input
                                    type="text"
                                    name="className"
                                    className="w-full p-2 border rounded mt-1"
                                    value={formData.className}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700">Roll Number</label>
                                <input
                                    type="text"
                                    name="rollNumber"
                                    className="w-full p-2 border rounded mt-1"
                                    value={formData.rollNumber}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </>
                    )}

                    {formData.role === 'TEACHER' && (
                        <div>
                            <label className="block text-gray-700">Subject</label>
                            <input
                                type="text"
                                name="subject"
                                className="w-full p-2 border rounded mt-1"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    )}

                    {formData.role === 'PARENT' && (
                        <div>
                            <label className="block text-gray-700">Student ID (Child)</label>
                            <input
                                type="number"
                                name="studentId"
                                className="w-full p-2 border rounded mt-1"
                                value={formData.studentId}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                    >
                        Register
                    </button>
                </form>
                <p className="mt-4 text-center text-gray-600">
                    Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
