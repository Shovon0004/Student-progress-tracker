import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Input, Select, TextArea, PageContainer, PageTitle, SectionTitle } from '../components/StyledComponents';
import { Users, BookOpen, Bell, Award, CheckCircle, XCircle } from 'lucide-react';

const TeacherDashboard = () => {
    const { user, token } = useAuth();
    const [activeTab, setActiveTab] = useState('students');
    const [exams, setExams] = useState([]);
    const [students, setStudents] = useState([]);
    const [notices, setNotices] = useState([]);
    const [feedback, setFeedback] = useState({});
    const [noticeForm, setNoticeForm] = useState({
        title: '',
        content: '',
        targetSections: 'ALL'
    });
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        fetchProfile();
        fetchExams();
        fetchStudents();
        fetchNotices();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/users/${user.userId}/teacher-profile`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProfile(response.data);
        } catch (error) {
            console.error("Error fetching profile", error);
        }
    };

    const fetchExams = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/exams/teacher/${user.userId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setExams(response.data);
        } catch (error) {
            console.error("Error fetching exams", error);
        }
    };

    const fetchStudents = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/users/teacher/${user.userId}/students`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStudents(response.data);
        } catch (error) {
            console.error("Error fetching students", error);
        }
    };

    const fetchNotices = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/notices/teacher/${user.userId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNotices(response.data);
        } catch (error) {
            console.error("Error fetching notices", error);
        }
    };

    const handleVerifyExam = async (examId) => {
        try {
            await axios.put(`http://localhost:8080/api/exams/${examId}/verify`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchExams();
            alert('Exam verified successfully! ✅');
        } catch (error) {
            console.error("Error verifying exam", error);
            alert('Failed to verify exam ❌');
        }
    };

    const handleAddFeedback = async (examId) => {
        if (!feedback[examId]) return;
        try {
            await axios.post(`http://localhost:8080/api/feedback/exam/${examId}`, {
                content: feedback[examId]
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setFeedback({ ...feedback, [examId]: '' });
            alert('Feedback added successfully! ✅');
        } catch (error) {
            console.error("Error adding feedback", error);
            alert('Failed to add feedback ❌');
        }
    };

    const handlePostNotice = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`http://localhost:8080/api/notices/teacher/${user.userId}`, noticeForm, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNoticeForm({ title: '', content: '', targetSections: 'ALL' });
            fetchNotices();
            alert('Notice posted successfully! ✅');
        } catch (error) {
            console.error("Error posting notice", error);
            alert('Failed to post notice ❌');
        }
    };

    return (
        <PageContainer>
            <PageTitle>👨‍🏫 Teacher Dashboard</PageTitle>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', flexWrap: 'wrap' }}>
                <TabButton active={activeTab === 'students'} onClick={() => setActiveTab('students')}>
                    <Users size={18} />
                    Students
                </TabButton>
                <TabButton active={activeTab === 'exams'} onClick={() => setActiveTab('exams')}>
                    <BookOpen size={18} />
                    Exams
                </TabButton>
                <TabButton active={activeTab === 'notices'} onClick={() => setActiveTab('notices')}>
                    <Bell size={18} />
                    Notices
                </TabButton>
            </div>

            {/* Students Tab */}
            {activeTab === 'students' && (
                <Card>
                    <SectionTitle>My Students ({students.length})</SectionTitle>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ background: 'white', borderBottom: '2px solid var(--primary-border)' }}>
                                    <th style={tableHeaderStyle}>Name</th>
                                    <th style={tableHeaderStyle}>Email</th>
                                    <th style={tableHeaderStyle}>Class</th>
                                    <th style={tableHeaderStyle}>Section</th>
                                    <th style={tableHeaderStyle}>Roll No</th>
                                    <th style={tableHeaderStyle}>Unique Roll No</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((student, index) => (
                                    <tr key={index} style={{ borderBottom: '1px solid #ddd' }}>
                                        <td style={tableCellStyle}>{student.name}</td>
                                        <td style={tableCellStyle}>{student.email}</td>
                                        <td style={tableCellStyle}>{student.studentProfile?.className}</td>
                                        <td style={tableCellStyle}>{student.studentProfile?.section}</td>
                                        <td style={tableCellStyle}>{student.studentProfile?.rollNumber}</td>
                                        <td style={tableCellStyle}>{student.studentProfile?.uniqueRollNumber}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}

            {/* Exams Tab */}
            {activeTab === 'exams' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {exams.map(exam => (
                        <Card key={exam.id}>
                            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--primary-border)', marginBottom: '10px' }}>
                                        {exam.student?.name} - {exam.subject}
                                    </h3>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginBottom: '15px' }}>
                                        <InfoItem label="Chapter" value={exam.chapterName || 'N/A'} />
                                        <InfoItem label="Exam Type" value={exam.examType} />
                                        <InfoItem label="Marks" value={`${exam.marksObtained}/${exam.totalMarks}`} />
                                        <InfoItem label="Percentage" value={`${((exam.marksObtained / exam.totalMarks) * 100).toFixed(2)}%`} />
                                        <InfoItem label="Date" value={new Date(exam.date).toLocaleDateString()} />
                                        <InfoItem label="Status" value={
                                            <span style={{
                                                padding: '4px 12px',
                                                borderRadius: '8px',
                                                fontWeight: '700',
                                                background: exam.verified ? '#10b981' : '#f59e0b',
                                                color: 'white',
                                                fontSize: '0.85rem'
                                            }}>
                                                {exam.verified ? '✓ Verified' : 'Pending'}
                                            </span>
                                        } />
                                    </div>

                                    <div style={{ marginTop: '15px' }}>
                                        <label style={{ display: 'block', fontWeight: '600', color: 'var(--primary-border)', marginBottom: '8px' }}>
                                            Add Feedback
                                        </label>
                                        <div style={{ display: 'flex', gap: '10px' }}>
                                            <input
                                                type="text"
                                                className="input-field"
                                                placeholder="Enter feedback..."
                                                value={feedback[exam.id] || ''}
                                                onChange={(e) => setFeedback({ ...feedback, [exam.id]: e.target.value })}
                                                style={{ flex: 1 }}
                                            />
                                            <Button onClick={() => handleAddFeedback(exam.id)} variant="secondary">
                                                Add
                                            </Button>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'center' }}>
                                    {!exam.verified && (
                                        <Button onClick={() => handleVerifyExam(exam.id)} variant="success">
                                            <CheckCircle size={18} style={{ marginRight: '8px', display: 'inline' }} />
                                            Verify Exam
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))}
                    {exams.length === 0 && (
                        <Card>
                            <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                                No exams to review 📚
                            </p>
                        </Card>
                    )}
                </div>
            )}

            {/* Notices Tab */}
            {activeTab === 'notices' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
                    <Card>
                        <SectionTitle>Post Notice</SectionTitle>
                        <form onSubmit={handlePostNotice}>
                            <Input
                                label="Title"
                                type="text"
                                value={noticeForm.title}
                                onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                                required
                            />
                            <TextArea
                                label="Content"
                                value={noticeForm.content}
                                onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })}
                                required
                            />
                            <Select
                                label="Target Sections"
                                value={noticeForm.targetSections}
                                onChange={(e) => setNoticeForm({ ...noticeForm, targetSections: e.target.value })}
                            >
                                <option value="ALL">All Sections</option>
                                {profile?.sections?.split(',').map(section => (
                                    <option key={section} value={section}>{section}</option>
                                ))}
                            </Select>
                            <Button type="submit">Post Notice</Button>
                        </form>
                    </Card>

                    <Card>
                        <SectionTitle>My Notices ({notices.length})</SectionTitle>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {notices.map(notice => (
                                <div key={notice.id} style={{
                                    padding: '15px',
                                    background: 'white',
                                    border: '2px solid var(--primary-border)',
                                    borderRadius: '10px'
                                }}>
                                    <h4 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--primary-border)', marginBottom: '8px' }}>
                                        {notice.title}
                                    </h4>
                                    <p style={{ color: '#666', marginBottom: '10px', lineHeight: '1.5' }}>
                                        {notice.content}
                                    </p>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{
                                            padding: '4px 10px',
                                            borderRadius: '8px',
                                            fontSize: '0.75rem',
                                            fontWeight: '700',
                                            background: 'var(--primary-button)',
                                            color: 'white'
                                        }}>
                                            {notice.targetSections}
                                        </span>
                                        <small style={{ color: '#999' }}>
                                            {new Date(notice.createdAt).toLocaleString()}
                                        </small>
                                    </div>
                                </div>
                            ))}
                            {notices.length === 0 && (
                                <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                                    No notices posted yet 📢
                                </p>
                            )}
                        </div>
                    </Card>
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

const InfoItem = ({ label, value }) => (
    <div>
        <span style={{ fontSize: '0.85rem', color: '#666', fontWeight: '600' }}>{label}: </span>
        <span style={{ fontSize: '0.95rem', color: 'var(--primary-border)', fontWeight: '700' }}>{value}</span>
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

export default TeacherDashboard;
