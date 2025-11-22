import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const TeacherDashboard = () => {
    const { user, token } = useAuth();
    const [exams, setExams] = useState([]);
    const [feedback, setFeedback] = useState({});

    useEffect(() => {
        fetchExams();
    }, []);

    const fetchExams = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/exams', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setExams(response.data);
        } catch (error) {
            console.error("Error fetching exams", error);
        }
    };

    const handleVerify = async (examId) => {
        try {
            await axios.put(`http://localhost:8080/api/exams/${examId}/verify`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchExams();
        } catch (error) {
            console.error("Error verifying exam", error);
        }
    };

    const handleFeedbackSubmit = async (examId) => {
        try {
            await axios.post('http://localhost:8080/api/feedback', {
                teacherId: user.userId,
                examId: examId,
                comment: feedback[examId] || ''
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setFeedback({ ...feedback, [examId]: '' });
            alert('Feedback added successfully');
        } catch (error) {
            console.error("Error adding feedback", error);
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Teacher Dashboard</h1>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4">Student Submissions</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full table-auto">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="px-4 py-2 text-left">Student ID</th>
                                <th className="px-4 py-2 text-left">Subject</th>
                                <th className="px-4 py-2 text-left">Chapter</th>
                                <th className="px-4 py-2 text-left">Type</th>
                                <th className="px-4 py-2 text-left">Marks</th>
                                <th className="px-4 py-2 text-left">Date</th>
                                <th className="px-4 py-2 text-left">Status</th>
                                <th className="px-4 py-2 text-left">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {exams.map((exam) => (
                                <tr key={exam.id} className="border-b">
                                    <td className="px-4 py-2">{exam.student?.id || 'N/A'}</td>
                                    <td className="px-4 py-2">{exam.subject}</td>
                                    <td className="px-4 py-2">{exam.chapterName || '-'}</td>
                                    <td className="px-4 py-2">{exam.examType}</td>
                                    <td className="px-4 py-2">{exam.marksObtained} / {exam.totalMarks}</td>
                                    <td className="px-4 py-2">{exam.date}</td>
                                    <td className="px-4 py-2">
                                        <span className={`px-2 py-1 rounded text-sm ${exam.verified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                            {exam.verified ? 'Verified' : 'Pending'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-2">
                                        {!exam.verified && (
                                            <button
                                                onClick={() => handleVerify(exam.id)}
                                                className="bg-green-500 text-white px-3 py-1 rounded text-sm mr-2 hover:bg-green-600"
                                            >
                                                Verify
                                            </button>
                                        )}
                                        <div className="mt-2 flex">
                                            <input
                                                type="text"
                                                placeholder="Add feedback..."
                                                className="border rounded px-2 py-1 text-sm mr-2"
                                                value={feedback[exam.id] || ''}
                                                onChange={(e) => setFeedback({ ...feedback, [exam.id]: e.target.value })}
                                            />
                                            <button
                                                onClick={() => handleFeedbackSubmit(exam.id)}
                                                className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                                            >
                                                Send
                                            </button>
                                        </div>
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

export default TeacherDashboard;
