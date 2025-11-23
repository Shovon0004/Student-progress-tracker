import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Input, PageContainer, PageTitle, SectionTitle } from '../components/StyledComponents';
import { User, Edit2, Save, X, Upload } from 'lucide-react';

const Profile = () => {
    const { user, token } = useAuth();
    const [profile, setProfile] = useState(null);
    const [userInfo, setUserInfo] = useState({ name: '', email: '', profileImage: '' });
    const [isEditing, setIsEditing] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchProfile();
        fetchUserInfo();
    }, []);

    const fetchUserInfo = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/users/${user.userId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUserInfo({
                name: response.data.name,
                email: response.data.email,
                profileImage: response.data.profileImage
            });
        } catch (error) {
            console.error("Error fetching user info", error);
        }
    };

    const fetchProfile = async () => {
        try {
            let endpoint = '';
            if (user.role === 'STUDENT') {
                endpoint = `/api/users/${user.userId}/student-profile`;
            } else if (user.role === 'TEACHER') {
                endpoint = `/api/users/${user.userId}/teacher-profile`;
            } else if (user.role === 'PARENT') {
                endpoint = `/api/users/${user.userId}/parent-profile`;
            }

            const response = await axios.get(`http://localhost:8080${endpoint}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProfile(response.data);
        } catch (error) {
            console.error("Error fetching profile", error);
        }
    };

    const handleUpdateUser = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:8080/api/users/${user.userId}`, userInfo, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMessage('Profile updated successfully! ✅');
            setIsEditing(false);
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error("Error updating profile", error);
            setMessage('Error updating profile ❌');
        }
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await axios.post(
                `http://localhost:8080/api/users/${user.userId}/image`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );
            setUserInfo({ ...userInfo, profileImage: response.data.profileImage });
            setMessage('Profile image updated! ✅');
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error("Error uploading image", error);
            setMessage('Error uploading image ❌');
        }
    };

    return (
        <PageContainer>
            <PageTitle>👤 My Profile</PageTitle>

            {message && (
                <div style={{
                    background: message.includes('✅') ? '#10b981' : '#ef4444',
                    color: 'white',
                    padding: '15px 20px',
                    borderRadius: '10px',
                    marginBottom: '20px',
                    fontWeight: '700',
                    border: '2px solid var(--primary-border)',
                    boxShadow: '3px 3px 0px 0px var(--primary-shadow)'
                }}>
                    {message}
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
                {/* Profile Picture Card */}
                <Card>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{
                            width: '200px',
                            height: '200px',
                            margin: '0 auto 20px',
                            borderRadius: '50%',
                            overflow: 'hidden',
                            background: 'white',
                            border: '4px solid var(--primary-border)',
                            boxShadow: '4px 4px 0px 0px var(--primary-shadow)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            {userInfo.profileImage ? (
                                <img
                                    src={`http://localhost:8080/api/notes/download/${userInfo.profileImage}`}
                                    alt="Profile"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            ) : (
                                <User size={80} color="var(--primary-border)" />
                            )}
                        </div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary-border)', marginBottom: '10px' }}>
                            {userInfo.name}
                        </h3>
                        <p style={{ color: 'var(--primary-button)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '20px' }}>
                            {user.role}
                        </p>
                        <label style={{ cursor: 'pointer' }}>
                            <div style={{
                                background: 'var(--primary-button)',
                                color: 'white',
                                padding: '10px 20px',
                                borderRadius: '10px',
                                fontWeight: '700',
                                border: '2px solid var(--primary-border)',
                                boxShadow: '3px 3px 0px 0px var(--primary-shadow)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.3s ease'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(2px)';
                                    e.currentTarget.style.boxShadow = '2px 2px 0px 0px var(--primary-shadow)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '3px 3px 0px 0px var(--primary-shadow)';
                                }}>
                                <Upload size={18} />
                                Change Photo
                            </div>
                            <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                        </label>
                    </div>
                </Card>

                {/* Profile Information Card */}
                <Card>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <SectionTitle>Basic Information</SectionTitle>
                        {!isEditing ? (
                            <Button onClick={() => setIsEditing(true)} variant="secondary">
                                <Edit2 size={18} style={{ marginRight: '8px', display: 'inline' }} />
                                Edit
                            </Button>
                        ) : (
                            <Button onClick={() => setIsEditing(false)} variant="danger">
                                <X size={18} style={{ marginRight: '8px', display: 'inline' }} />
                                Cancel
                            </Button>
                        )}
                    </div>

                    {isEditing ? (
                        <form onSubmit={handleUpdateUser}>
                            <Input
                                label="Name"
                                type="text"
                                value={userInfo.name}
                                onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
                                required
                            />
                            <Input
                                label="Email"
                                type="email"
                                value={userInfo.email}
                                onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
                                required
                            />
                            <Button type="submit" variant="success">
                                <Save size={18} style={{ marginRight: '8px', display: 'inline' }} />
                                Save Changes
                            </Button>
                        </form>
                    ) : (
                        <div>
                            <InfoRow label="Name" value={userInfo.name} />
                            <InfoRow label="Email" value={userInfo.email} />
                            <InfoRow label="Role" value={user.role} />
                        </div>
                    )}
                </Card>
            </div>

            {/* Role-specific Information */}
            {profile && (
                <Card style={{ marginTop: '30px' }}>
                    <SectionTitle>
                        {user.role === 'STUDENT' && '📚 Student Information'}
                        {user.role === 'TEACHER' && '👨‍🏫 Teacher Information'}
                        {user.role === 'PARENT' && '👨‍👩‍👧 Parent Information'}
                    </SectionTitle>

                    {user.role === 'STUDENT' && (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                            <InfoRow label="Class" value={profile.className} />
                            <InfoRow label="Section" value={profile.section} />
                            <InfoRow label="Roll Number" value={profile.rollNumber} />
                            <InfoRow label="Unique Roll Number" value={profile.uniqueRollNumber} />
                        </div>
                    )}

                    {user.role === 'TEACHER' && (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                            <InfoRow label="Subject" value={profile.subject} />
                            <InfoRow label="Sections" value={profile.sections} />
                        </div>
                    )}

                    {user.role === 'PARENT' && profile.student && (
                        <div>
                            <InfoRow label="Student Name" value={profile.student.name} />
                            <InfoRow label="Student Email" value={profile.student.email} />
                        </div>
                    )}
                </Card>
            )}
        </PageContainer>
    );
};

const InfoRow = ({ label, value }) => (
    <div style={{ marginBottom: '15px' }}>
        <label style={{
            display: 'block',
            fontSize: '0.9rem',
            fontWeight: '600',
            color: '#666',
            marginBottom: '5px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
        }}>
            {label}
        </label>
        <div style={{
            padding: '12px 15px',
            background: 'white',
            border: '2px solid var(--primary-border)',
            borderRadius: '8px',
            fontWeight: '600',
            color: 'var(--primary-border)'
        }}>
            {value || 'N/A'}
        </div>
    </div>
);

export default Profile;
