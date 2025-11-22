import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

const ParentDashboard = () => {
    const { user, token } = useAuth();
    const [exams, setExams] = useState([]);
    const [childName, setChildName] = useState('');

    useEffect(() => {
        fetchChildData();
    }, []);

    const fetchChildData = async () => {
        try {
            // First get parent profile to find student ID
            const profileRes = await axios.get(`http://localhost:8080/api/users/${user.userId}/parent-profile`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            const student = profileRes.data.student;
            if (student) {
                setChildName(student.name);
                // Fetch exams for the student
                const examsRes = await axios.get(`http://localhost:8080/api/exams/student/${student.id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setExams(examsRes.data);
            }
        } catch (error) {
            console.error("Error fetching child data", error);
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Parent Dashboard</h1>
            {childName && <h2 className="text-xl mb-4 text-gray-600">Viewing progress for: <span className="font-bold text-blue-600">{childName}</span></h2>}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Progress Graph Line */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Performance Trend</h2>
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

                {/* Progress Graph Bar */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Marks Comparison</h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={exams}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="subject" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="marksObtained" fill="#82ca9d" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Exam List */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4">Exam Details</h2>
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
                                <th className="px-4 py-2 text-left">Teacher Feedback</th>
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
                                    <td className="px-4 py-2 text-gray-500 italic">
                                        {/* Fetch feedback separately or include in exam DTO. For now, placeholder */}
                                        View in details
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

export default ParentDashboard;
