import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Input, Select, TextArea, PageContainer, PageTitle, SectionTitle } from '../components/StyledComponents';
import { Upload, Download, FileText, Users as UsersIcon, Lock } from 'lucide-react';

const Library = () => {
    const { user, token } = useAuth();
    const [activeTab, setActiveTab] = useState('my-notes');
    const [myNotes, setMyNotes] = useState([]);
    const [sharedNotes, setSharedNotes] = useState([]);
    const [profile, setProfile] = useState(null);
    const [uploadForm, setUploadForm] = useState({
        title: '',
        description: '',
        isPublic: false,
        file: null
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    useEffect(() => {
        if (user) {
            fetchMyNotes();
        }
    }, [user]);

    useEffect(() => {
        if (profile) {
            fetchSharedNotes();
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

    const fetchMyNotes = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/notes/student/${user.userId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMyNotes(response.data);
        } catch (error) {
            console.error("Error fetching my notes", error);
        }
    };

    const fetchSharedNotes = async () => {
        try {
            const section = `${profile.className}-${profile.section}`;
            const response = await axios.get(`http://localhost:8080/api/notes/shared/${section}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSharedNotes(response.data);
        } catch (error) {
            console.error("Error fetching shared notes", error);
        }
    };

    const handleFileChange = (e) => {
        setUploadForm({ ...uploadForm, file: e.target.files[0] });
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!uploadForm.file) {
            alert("Please select a file");
            return;
        }

        const formData = new FormData();
        formData.append('file', uploadForm.file);
        formData.append('title', uploadForm.title);
        formData.append('description', uploadForm.description);
        formData.append('isPublic', uploadForm.isPublic);

        if (profile) {
            formData.append('sharedWithSections', `${profile.className}-${profile.section}`);
        }

        try {
            await axios.post(`http://localhost:8080/api/notes/student/${user.userId}`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            alert("Note uploaded successfully! ✅");
            setUploadForm({ title: '', description: '', isPublic: false, file: null });
            fetchMyNotes();
            if (uploadForm.isPublic) fetchSharedNotes();
        } catch (error) {
            console.error("Error uploading note", error);
            alert("Failed to upload note ❌");
        }
    };

    const handleDownload = async (fileName, originalName) => {
        try {
            const response = await axios.get(`http://localhost:8080/api/notes/download/${fileName}`, {
                headers: { Authorization: `Bearer ${token}` },
                responseType: 'blob'
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', originalName || fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error("Error downloading file", error);
        }
    };

    return (
        <PageContainer>
            <PageTitle>📚 Library & Notes</PageTitle>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
                <TabButton active={activeTab === 'my-notes'} onClick={() => setActiveTab('my-notes')}>
                    <FileText size={18} />
                    My Notes
                </TabButton>
                <TabButton active={activeTab === 'shared-notes'} onClick={() => setActiveTab('shared-notes')}>
                    <UsersIcon size={18} />
                    Shared Class Notes
                </TabButton>
                <TabButton active={activeTab === 'upload'} onClick={() => setActiveTab('upload')}>
                    <Upload size={18} />
                    Upload Note
                </TabButton>
            </div>

            {/* My Notes */}
            {activeTab === 'my-notes' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                    {myNotes.map(note => (
                        <NoteCard
                            key={note.id}
                            note={note}
                            onDownload={() => handleDownload(note.fileName, note.title)}
                            isOwn={true}
                        />
                    ))}
                    {myNotes.length === 0 && (
                        <Card>
                            <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                                No notes found. Upload your first note! 📝
                            </p>
                        </Card>
                    )}
                </div>
            )}

            {/* Shared Notes */}
            {activeTab === 'shared-notes' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                    {sharedNotes.map(note => (
                        <NoteCard
                            key={note.id}
                            note={note}
                            onDownload={() => handleDownload(note.fileName, note.title)}
                            isOwn={false}
                        />
                    ))}
                    {sharedNotes.length === 0 && (
                        <Card>
                            <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                                No shared notes available for your class. 🤝
                            </p>
                        </Card>
                    )}
                </div>
            )}

            {/* Upload Form */}
            {activeTab === 'upload' && (
                <Card style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <SectionTitle>Upload a Note</SectionTitle>
                    <form onSubmit={handleUpload}>
                        <Input
                            label="Title"
                            type="text"
                            value={uploadForm.title}
                            onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                            placeholder="e.g., Chapter 5 Notes"
                            required
                        />
                        <TextArea
                            label="Description"
                            value={uploadForm.description}
                            onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                            placeholder="Brief description of the notes..."
                        />
                        <div style={{ marginBottom: '15px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: '600',
                                color: 'var(--primary-border)'
                            }}>
                                File
                            </label>
                            <input
                                type="file"
                                onChange={handleFileChange}
                                className="input-field"
                                style={{ width: '100%' }}
                                required
                            />
                        </div>
                        <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <input
                                type="checkbox"
                                id="isPublic"
                                checked={uploadForm.isPublic}
                                onChange={(e) => setUploadForm({ ...uploadForm, isPublic: e.target.checked })}
                                style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                            />
                            <label htmlFor="isPublic" style={{ fontWeight: '600', color: 'var(--primary-border)', cursor: 'pointer' }}>
                                Share with my class (Collaborate) 🤝
                            </label>
                        </div>
                        <Button type="submit" variant="primary">
                            <Upload size={18} style={{ marginRight: '8px', display: 'inline' }} />
                            Upload Note
                        </Button>
                    </form>
                </Card>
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

const NoteCard = ({ note, onDownload, isOwn }) => (
    <Card hover>
        <div style={{ marginBottom: '15px' }}>
            <h3 style={{
                fontSize: '1.3rem',
                fontWeight: '800',
                color: 'var(--primary-border)',
                marginBottom: '8px'
            }}>
                {note.title}
            </h3>
            <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.5' }}>
                {note.description || 'No description'}
            </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <span style={{
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '0.8rem',
                fontWeight: '700',
                background: note.public ? '#10b981' : '#6b7280',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
            }}>
                {note.public ? <><UsersIcon size={14} /> Shared</> : <><Lock size={14} /> Private</>}
            </span>
            {!isOwn && note.uploadedBy && (
                <span style={{ fontSize: '0.8rem', color: '#666', fontWeight: '600' }}>
                    By: {note.uploadedBy.name}
                </span>
            )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: '#999' }}>
                {new Date(note.createdAt).toLocaleDateString()}
            </span>
            <Button onClick={onDownload} variant="primary">
                <Download size={16} style={{ marginRight: '6px', display: 'inline' }} />
                Download
            </Button>
        </div>
    </Card>
);

export default Library;
