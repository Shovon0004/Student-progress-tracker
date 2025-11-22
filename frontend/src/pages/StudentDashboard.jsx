import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const StudentDashboard = () => {
    const { user, token } = useAuth();
    const [exams, setExams] = useState([]);
    const [formData, setFormData] = useState({
        subject: '',
        chapterName: '',
        examType: 'Unit Test',
        marksObtained: '',
        totalMarks: '',
        date: ''
    });

    useEffect(() => {
        fetchExams();
    }, []);

    const fetchExams = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/exams/student/${user.userId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setExams(response.data);
        } catch (error) {
            console.error("Error fetching exams", error);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`http://localhost:8080/api/exams/student/${user.userId}`, formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchExams();
            setFormData({ subject: '', chapterName: '', examType: 'Unit Test', marksObtained: '', totalMarks: '', date: '' });
        } catch (error) {
            console.error("Error adding exam", error);
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Student Dashboard</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Add Marks Form */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Add Exam Marks</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-gray-700">Subject</label>
                            <input type="text" name="subject" value={formData.subject} onChange={handleChange} className="w-full p-2 border rounded" required />
                        </div>
                        <div>
                            <label className="block text-gray-700">Chapter Name (Optional)</label>
                            <input type="text" name="chapterName" value={formData.chapterName} onChange={handleChange} className="w-full p-2 border rounded" placeholder="e.g. Algebra, Thermodynamics" />
                        </div>
                        <div>
                            <label className="block text-gray-700">Exam Type</label>
                            <select name="examType" value={formData.examType} onChange={handleChange} className="w-full p-2 border rounded">
                                <option>Unit Test</option>
                                <option>Chapter Test</option>
                                <option>Half-Yearly</option>
                                <option>Final</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-gray-700">Marks Obtained</label>
                                <input type="number" name="marksObtained" value={formData.marksObtained} onChange={handleChange} className="w-full p-2 border rounded" required />
                            </div>
                            <div>
                                <label className="block text-gray-700">Total Marks</label>
                                <input type="number" name="totalMarks" value={formData.totalMarks} onChange={handleChange} className="w-full p-2 border rounded" required />
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-700">Date</label>
                            <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full p-2 border rounded" required />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add Marks</button>
                    </form>
                </div>

                {/* Progress Graph */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Progress Overview</h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={exams}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="examType" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="marksObtained" stroke="#8884d8" activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Exam List */}
            <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4">Exam History</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full table-auto">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="px-4 py-2 text-left">Subject</th>
                                <th className="px-4 py-2 text-left">Chapter</th>
                                <th className="px-4 py-2 text-left">Type</th>
                                <th className="px-4 py-2 text-left">Marks</th>
                                <th className="px-4 py-2 text-left">Total</th>
                                <th className="px-4 py-2 text-left">Date</th>
                                <th className="px-4 py-2 text-left">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {exams.map((exam) => (
                                <tr key={exam.id} className="border-b">
                                    <td className="px-4 py-2">{exam.subject}</td>
                                    <td className="px-4 py-2">{exam.chapterName || '-'}</td>
                                    <td className="px-4 py-2">{exam.examType}</td>
                                    <td className="px-4 py-2">{exam.marksObtained}</td>
                                    <td className="px-4 py-2">{exam.totalMarks}</td>
                                    <td className="px-4 py-2">{exam.date}</td>
                                    <td className="px-4 py-2">
                                        <span className={`px-2 py-1 rounded text-sm ${exam.verified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                            {exam.verified ? 'Verified' : 'Pending'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
