import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card, Button, PageContainer, PageTitle, SectionTitle } from '../components/StyledComponents';
import { User, BookOpen, TrendingUp, Bell, Award } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ParentDashboard = () => {
    const { user, token } = useAuth();
    const [student, setStudent] = useState(null);
    const [exams, setExams] = useState([]);
    const [notices, setNotices] = useState([]);
    const [todos, setTodos] = useState([]);

    useEffect(() => {
        fetchStudentInfo();
    }, []);

    useEffect(() => {
        if (student) {
            fetchExams();
            fetchNotices();
            fetchTodos();
        }
    }, [student]);

    const fetchStudentInfo = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/users/${user.userId}/parent-profile`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStudent(response.data.student);
        } catch (error) {
            console.error("Error fetching student info", error);
        }
    };

    const fetchExams = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/exams/student/${student.id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setExams(response.data);
        } catch (error) {
            console.error("Error fetching exams", error);
        }
    };

    const fetchNotices = async () => {
        try {
            const section = `${student.studentProfile.className}-${student.studentProfile.section}`;
            const response = await axios.get(`http://localhost:8080/api/notices/section/${section}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNotices(response.data);
        } catch (error) {
            console.error("Error fetching notices", error);
        }
    };

    const fetchTodos = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/todos/student/${student.id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setTodos(response.data);
        } catch (error) {
            console.error("Error fetching todos", error);
        }
    };

    const calculateAverage = () => {
        if (exams.length === 0) return 0;
        const total = exams.reduce((sum, exam) => sum + (exam.marksObtained / exam.totalMarks) * 100, 0);
        return (total / exams.length).toFixed(2);
    };

    if (!student) {
        return (
            <PageContainer>
                <PageTitle>👨‍👩‍👧 Parent Dashboard</PageTitle>
                <Card>
                    <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                        Loading student information... ⏳
                    </p>
                </Card>
            </PageContainer>
        );
    }

    return (
        <PageContainer>
            <PageTitle>👨‍👩‍👧 Parent Dashboard</PageTitle>

            {/* Student Info Card */}
            <Card style={{ marginBottom: '30px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        background: 'var(--primary-button)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '3px solid var(--primary-border)',
                        boxShadow: '3px 3px 0px 0px var(--primary-shadow)',
                        color: 'white'
                    }}>
                        <User size={40} />
                    </div>
                    <div style={{ flex: 1 }}>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: '900', color: 'var(--primary-border)', marginBottom: '8px' }}>
                            {student.name}
                        </h2>
                        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                            <InfoBadge label="Class" value={student.studentProfile?.className} />
                            <InfoBadge label="Section" value={student.studentProfile?.section} />
                            <InfoBadge label="Roll No" value={student.studentProfile?.rollNumber} />
                            <InfoBadge label="Email" value={student.email} />
                        </div>
                    </div>
                </div>
            </Card>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                <StatCard
                    icon={<Award size={35} />}
                    title="Average Score"
                    value={`${calculateAverage()}%`}
                    color="var(--primary-button)"
                />
                <StatCard
                    icon={<BookOpen size={35} />}
                    title="Total Exams"
                    value={exams.length}
                    color="#10b981"
                />
                <StatCard
                    icon={<TrendingUp size={35} />}
                    title="Pending Tasks"
                    value={todos.filter(t => !t.completed).length}
                    color="#f59e0b"
                />
                <StatCard
                    icon={<Bell size={35} />}
                    title="Notices"
                    value={notices.length}
                    color="#3b82f6"
                />
            </div>

            {/* Progress Chart */}
            <Card style={{ marginBottom: '30px' }}>
                <SectionTitle>Academic Progress</SectionTitle>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={exams}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="subject" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="marksObtained" stroke="var(--primary-button)" strokeWidth={3} name="Marks Obtained" />
                    </LineChart>
                </ResponsiveContainer>
            </Card>

            {/* Exams Table */}
            <Card style={{ marginBottom: '30px' }}>
                <SectionTitle>Exam Results</SectionTitle>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: 'white', borderBottom: '2px solid var(--primary-border)' }}>
                                <th style={tableHeaderStyle}>Subject</th>
                                <th style={tableHeaderStyle}>Chapter</th>
                                <th style={tableHeaderStyle}>Type</th>
                                <th style={tableHeaderStyle}>Marks</th>
                                <th style={tableHeaderStyle}>Percentage</th>
                                <th style={tableHeaderStyle}>Status</th>
                                <th style={tableHeaderStyle}>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {exams.map((exam, index) => (
                                <tr key={index} style={{ borderBottom: '1px solid #ddd' }}>
                                    <td style={tableCellStyle}>{exam.subject}</td>
                                    <td style={tableCellStyle}>{exam.chapterName || 'N/A'}</td>
                                    <td style={tableCellStyle}>{exam.examType}</td>
                                    <td style={tableCellStyle}>{exam.marksObtained}/{exam.totalMarks}</td>
                                    <td style={tableCellStyle}>
                                        <span style={{
                                            padding: '4px 12px',
                                            borderRadius: '8px',
                                            fontWeight: '700',
                                            background: getPercentageColor((exam.marksObtained / exam.totalMarks) * 100),
                                            color: 'white'
                                        }}>
                                            {((exam.marksObtained / exam.totalMarks) * 100).toFixed(2)}%
                                        </span>
                                    </td>
                                    <td style={tableCellStyle}>
                                        <span style={{
                                            padding: '4px 10px',
                                            borderRadius: '8px',
                                            fontSize: '0.8rem',
                                            fontWeight: '700',
                                            background: exam.verified ? '#10b981' : '#f59e0b',
                                            color: 'white'
                                        }}>
                                            {exam.verified ? '✓ Verified' : 'Pending'}
                                        </span>
                                    </td>
                                    <td style={tableCellStyle}>{new Date(exam.date).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {exams.length === 0 && (
                    <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                        No exam records found 📚
                    </p>
                )}
            </Card>

            {/* Tasks */}
            <Card style={{ marginBottom: '30px' }}>
                <SectionTitle>Student's Tasks</SectionTitle>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {todos.map(todo => (
                        <div key={todo.id} style={{
                            padding: '15px',
                            background: 'white',
                            border: '2px solid var(--primary-border)',
                            borderRadius: '10px',
                            opacity: todo.completed ? 0.6 : 1
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                <div>
                                    <h4 style={{
                                        fontSize: '1.1rem',
                                        fontWeight: '700',
                                        color: 'var(--primary-border)',
                                        textDecoration: todo.completed ? 'line-through' : 'none',
                                        marginBottom: '5px'
                                    }}>
                                        {todo.title}
                                    </h4>
                                    <p style={{ color: '#666', fontSize: '0.9rem' }}>{todo.description}</p>
                                </div>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    <span style={{
                                        padding: '4px 10px',
                                        borderRadius: '8px',
                                        fontSize: '0.75rem',
                                        fontWeight: '700',
                                        background: getPriorityColor(todo.priority),
                                        color: 'white'
                                    }}>
                                        {todo.priority}
                                    </span>
                                    <span style={{
                                        padding: '4px 10px',
                                        borderRadius: '8px',
                                        fontSize: '0.75rem',
                                        fontWeight: '700',
                                        background: todo.completed ? '#10b981' : '#6b7280',
                                        color: 'white'
                                    }}>
                                        {todo.completed ? '✓ Done' : 'Pending'}
                                    </span>
                                </div>
                            </div>
                            <small style={{ color: '#999', marginTop: '8px', display: 'block' }}>
                                Due: {new Date(todo.dueDate).toLocaleDateString()}
                            </small>
                        </div>
                    ))}
                    {todos.length === 0 && (
                        <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                            No tasks assigned ✨
                        </p>
                    )}
                </div>
            </Card>

            {/* Notices */}
            <Card>
                <SectionTitle>Class Notices</SectionTitle>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '15px' }}>
                    {notices.map(notice => (
                        <div key={notice.id} style={{
                            padding: '15px',
                            background: 'white',
                            border: '2px solid var(--primary-border)',
                            borderRadius: '10px'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <h4 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--primary-border)' }}>
                                    {notice.title}
                                </h4>
                                <span style={{
                                    padding: '4px 8px',
                                    borderRadius: '6px',
                                    fontSize: '0.7rem',
                                    fontWeight: '700',
                                    background: 'var(--primary-button)',
                                    color: 'white'
                                }}>
                                    {notice.teacher?.name}
                                </span>
                            </div>
                            <p style={{ color: '#666', lineHeight: '1.5', marginBottom: '10px' }}>
                                {notice.content}
                            </p>
                            <small style={{ color: '#999' }}>
                                {new Date(notice.createdAt).toLocaleString()}
                            </small>
                        </div>
                    ))}
                    {notices.length === 0 && (
                        <p style={{ textAlign: 'center', color: '#666', padding: '40px', gridColumn: '1 / -1' }}>
                            No notices available 📢
                        </p>
                    )}
                </div>
            </Card>
        </PageContainer>
    );
};

const StatCard = ({ icon, title, value, color }) => (
    <Card hover style={{ textAlign: 'center' }}>
        <div style={{
            width: '60px',
            height: '60px',
            background: color,
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            border: '2px solid var(--primary-border)',
            boxShadow: '2px 2px 0px 0px var(--primary-shadow)',
            color: 'white'
        }}>
            {icon}
        </div>
        <h3 style={{ fontSize: '1.8rem', fontWeight: '900', color: 'var(--primary-border)', marginBottom: '5px' }}>
            {value}
        </h3>
        <p style={{ color: '#666', fontWeight: '600', fontSize: '0.9rem' }}>{title}</p>
    </Card>
);

const InfoBadge = ({ label, value }) => (
    <div style={{
        padding: '6px 12px',
        background: 'white',
        border: '2px solid var(--primary-border)',
        borderRadius: '8px',
        fontSize: '0.85rem'
    }}>
        <span style={{ color: '#666', fontWeight: '600' }}>{label}: </span>
        <span style={{ color: 'var(--primary-border)', fontWeight: '800' }}>{value}</span>
    </div>
);

const tableHeaderStyle = {
    padding: '12px',
    textAlign: 'left',
    fontWeight: '800',
    color: 'var(--primary-border)'
};

const tableCellStyle = {
    padding: '12px',
    color: '#666',
    fontWeight: '500'
};

const getPercentageColor = (percentage) => {
    if (percentage >= 80) return '#10b981';
    if (percentage >= 60) return '#f59e0b';
    return '#ef4444';
};

const getPriorityColor = (priority) => {
    if (priority === 'HIGH') return '#ef4444';
    if (priority === 'MEDIUM') return '#f59e0b';
    return '#10b981';
};

export default ParentDashboard;
