import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Input, Select, PageContainer, PageTitle, SectionTitle } from '../components/StyledComponents';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BookOpen, TrendingUp, CheckSquare, Bell, Calendar, Award } from 'lucide-react';

const StudentDashboard = () => {
    const { user, token } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');
    const [exams, setExams] = useState([]);
    const [todos, setTodos] = useState([]);
    const [notices, setNotices] = useState([]);
    const [profile, setProfile] = useState(null);
    const [formData, setFormData] = useState({
        subject: '',
        chapterName: '',
        examType: 'Unit Test',
        marksObtained: '',
        totalMarks: '',
        date: ''
    });
    const [todoForm, setTodoForm] = useState({
        title: '',
        description: '',
        dueDate: '',
        priority: 'MEDIUM'
    });

    useEffect(() => {
        fetchProfile();
        fetchExams();
        fetchTodos();
    }, []);

    useEffect(() => {
        if (profile) {
            fetchNotices();
        }
    }, [profile]);

    const fetchProfile = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/users/${user.userId}/student-profile`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProfile(response.data);
        } catch (error) {
            console.error("Error fetching profile", error);
        }
    };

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

    const fetchTodos = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/todos/student/${user.userId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setTodos(response.data);
        } catch (error) {
            console.error("Error fetching todos", error);
        }
    };

    const fetchNotices = async () => {
        try {
            const section = `${profile.className}-${profile.section}`;
            const response = await axios.get(`http://localhost:8080/api/notices/section/${section}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNotices(response.data);
        } catch (error) {
            console.error("Error fetching notices", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`http://localhost:8080/api/exams/student/${user.userId}`, formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchExams();
            setFormData({ subject: '', chapterName: '', examType: 'Unit Test', marksObtained: '', totalMarks: '', date: '' });
            alert('Exam added successfully! ✅');
        } catch (error) {
            console.error("Error adding exam", error);
            alert('Failed to add exam ❌');
        }
    };

    const handleTodoSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`http://localhost:8080/api/todos/student/${user.userId}`, todoForm, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchTodos();
            setTodoForm({ title: '', description: '', dueDate: '', priority: 'MEDIUM' });
            alert('Task added successfully! ✅');
        } catch (error) {
            console.error("Error adding todo", error);
            alert('Failed to add task ❌');
        }
    };

    const handleToggleTodo = async (todoId) => {
        try {
            await axios.put(`http://localhost:8080/api/todos/${todoId}/toggle`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchTodos();
        } catch (error) {
            console.error("Error toggling todo", error);
        }
    };

    const calculateAverage = () => {
        if (exams.length === 0) return 0;
        const total = exams.reduce((sum, exam) => sum + (exam.marksObtained / exam.totalMarks) * 100, 0);
        return (total / exams.length).toFixed(2);
    };

    return (
        <PageContainer>
            <PageTitle>📊 Student Dashboard</PageTitle>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', flexWrap: 'wrap' }}>
                <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')}>
                    <TrendingUp size={18} />
                    Overview
                </TabButton>
                <TabButton active={activeTab === 'exams'} onClick={() => setActiveTab('exams')}>
                    <BookOpen size={18} />
                    Exams
                </TabButton>
                <TabButton active={activeTab === 'todos'} onClick={() => setActiveTab('todos')}>
                    <CheckSquare size={18} />
                    To-Do
                </TabButton>
                <TabButton active={activeTab === 'notices'} onClick={() => setActiveTab('notices')}>
                    <Bell size={18} />
                    Notices
                </TabButton>
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                    <StatCard
                        icon={<Award size={40} />}
                        title="Average Score"
                        value={`${calculateAverage()}%`}
                        color="var(--primary-button)"
                    />
                    <StatCard
                        icon={<BookOpen size={40} />}
                        title="Total Exams"
                        value={exams.length}
                        color="#10b981"
                    />
                    <StatCard
                        icon={<CheckSquare size={40} />}
                        title="Pending Tasks"
                        value={todos.filter(t => !t.completed).length}
                        color="#f59e0b"
                    />
                    <StatCard
                        icon={<Bell size={40} />}
                        title="New Notices"
                        value={notices.length}
                        color="#3b82f6"
                    />
                </div>
            )}

            {/* Exams Tab */}
            {activeTab === 'exams' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                    <Card>
                        <SectionTitle>Add Exam Marks</SectionTitle>
                        <form onSubmit={handleSubmit}>
                            <Input
                                label="Subject"
                                type="text"
                                value={formData.subject}
                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                required
                            />
                            <Input
                                label="Chapter Name (Optional)"
                                type="text"
                                value={formData.chapterName}
                                onChange={(e) => setFormData({ ...formData, chapterName: e.target.value })}
                                placeholder="e.g., Algebra"
                            />
                            <Select
                                label="Exam Type"
                                value={formData.examType}
                                onChange={(e) => setFormData({ ...formData, examType: e.target.value })}
                            >
                                <option>Unit Test</option>
                                <option>Chapter Test</option>
                                <option>Half-Yearly</option>
                                <option>Final</option>
                            </Select>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <Input
                                    label="Marks Obtained"
                                    type="number"
                                    value={formData.marksObtained}
                                    onChange={(e) => setFormData({ ...formData, marksObtained: e.target.value })}
                                    required
                                />
                                <Input
                                    label="Total Marks"
                                    type="number"
                                    value={formData.totalMarks}
                                    onChange={(e) => setFormData({ ...formData, totalMarks: e.target.value })}
                                    required
                                />
                            </div>
                            <Input
                                label="Date"
                                type="date"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                required
                            />
                            <Button type="submit">Add Marks</Button>
                        </form>
                    </Card>

                    <Card>
                        <SectionTitle>Progress Chart</SectionTitle>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={exams}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="subject" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="marksObtained" stroke="var(--primary-button)" strokeWidth={3} />
                            </LineChart>
                        </ResponsiveContainer>
                    </Card>

                    <Card style={{ gridColumn: '1 / -1' }}>
                        <SectionTitle>Exam History</SectionTitle>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ background: 'white', borderBottom: '2px solid var(--primary-border)' }}>
                                        <th style={tableHeaderStyle}>Subject</th>
                                        <th style={tableHeaderStyle}>Chapter</th>
                                        <th style={tableHeaderStyle}>Type</th>
                                        <th style={tableHeaderStyle}>Marks</th>
                                        <th style={tableHeaderStyle}>Percentage</th>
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
                                            <td style={tableCellStyle}>{new Date(exam.date).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
            )}

            {/* To-Do Tab */}
            {activeTab === 'todos' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
                    <Card>
                        <SectionTitle>Add Task</SectionTitle>
                        <form onSubmit={handleTodoSubmit}>
                            <Input
                                label="Title"
                                type="text"
                                value={todoForm.title}
                                onChange={(e) => setTodoForm({ ...todoForm, title: e.target.value })}
                                required
                            />
                            <Input
                                label="Description"
                                type="text"
                                value={todoForm.description}
                                onChange={(e) => setTodoForm({ ...todoForm, description: e.target.value })}
                            />
                            <Input
                                label="Due Date"
                                type="date"
                                value={todoForm.dueDate}
                                onChange={(e) => setTodoForm({ ...todoForm, dueDate: e.target.value })}
                                required
                            />
                            <Select
                                label="Priority"
                                value={todoForm.priority}
                                onChange={(e) => setTodoForm({ ...todoForm, priority: e.target.value })}
                            >
                                <option value="LOW">Low</option>
                                <option value="MEDIUM">Medium</option>
                                <option value="HIGH">High</option>
                            </Select>
                            <Button type="submit">Add Task</Button>
                        </form>
                    </Card>

                    <Card>
                        <SectionTitle>My Tasks</SectionTitle>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {todos.map(todo => (
                                <TodoItem key={todo.id} todo={todo} onToggle={() => handleToggleTodo(todo.id)} />
                            ))}
                            {todos.length === 0 && (
                                <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                                    No tasks yet. Add your first task! ✨
                                </p>
                            )}
                        </div>
                    </Card>
                </div>
            )}

            {/* Notices Tab */}
            {activeTab === 'notices' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
                    {notices.map(notice => (
                        <Card key={notice.id} hover>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                                <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--primary-border)' }}>
                                    {notice.title}
                                </h3>
                                <span style={{
                                    padding: '4px 10px',
                                    borderRadius: '8px',
                                    fontSize: '0.75rem',
                                    fontWeight: '700',
                                    background: 'var(--primary-button)',
                                    color: 'white'
                                }}>
                                    {notice.teacher?.name}
                                </span>
                            </div>
                            <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '10px' }}>
                                {notice.content}
                            </p>
                            <small style={{ color: '#999' }}>
                                {new Date(notice.createdAt).toLocaleString()}
                            </small>
                        </Card>
                    ))}
                    {notices.length === 0 && (
                        <Card>
                            <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                                No notices available 📢
                            </p>
                        </Card>
                    )}
                </div>
            )}
        </PageContainer>
    );
};

const TabButton = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        style={{
            padding: '12px 24px',
            borderRadius: '10px',
            fontWeight: '700',
            border: '2px solid var(--primary-border)',
            boxShadow: active ? '2px 2px 0px 0px var(--primary-shadow)' : '3px 3px 0px 0px var(--primary-shadow)',
            background: active ? 'var(--primary-button)' : 'white',
            color: active ? 'white' : 'var(--primary-border)',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transform: active ? 'translateY(2px)' : 'translateY(0)'
        }}
        onMouseEnter={(e) => {
            if (!active) {
                e.currentTarget.style.transform = 'translateY(2px)';
                e.currentTarget.style.boxShadow = '2px 2px 0px 0px var(--primary-shadow)';
            }
        }}
        onMouseLeave={(e) => {
            if (!active) {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '3px 3px 0px 0px var(--primary-shadow)';
            }
        }}
    >
        {children}
    </button>
);

const StatCard = ({ icon, title, value, color }) => (
    <Card hover style={{ textAlign: 'center' }}>
        <div style={{
            width: '70px',
            height: '70px',
            background: color,
            borderRadius: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 15px',
            border: '2px solid var(--primary-border)',
            boxShadow: '2px 2px 0px 0px var(--primary-shadow)',
            color: 'white'
        }}>
            {icon}
        </div>
        <h3 style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--primary-border)', marginBottom: '5px' }}>
            {value}
        </h3>
        <p style={{ color: '#666', fontWeight: '600' }}>{title}</p>
    </Card>
);

const TodoItem = ({ todo, onToggle }) => {
    const priorityColors = {
        LOW: '#10b981',
        MEDIUM: '#f59e0b',
        HIGH: '#ef4444'
    };

    return (
        <div style={{
            padding: '15px',
            background: 'white',
            border: '2px solid var(--primary-border)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            opacity: todo.completed ? 0.6 : 1,
            transition: 'all 0.3s ease'
        }}>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={onToggle}
                style={{ width: '20px', height: '20px', cursor: 'pointer' }}
            />
            <div style={{ flex: 1 }}>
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
                <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                    <span style={{
                        padding: '3px 8px',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        background: priorityColors[todo.priority],
                        color: 'white'
                    }}>
                        {todo.priority}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#999' }}>
                        <Calendar size={12} style={{ display: 'inline', marginRight: '4px' }} />
                        {new Date(todo.dueDate).toLocaleDateString()}
                    </span>
                </div>
            </div>
        </div>
    );
};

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

export default StudentDashboard;
