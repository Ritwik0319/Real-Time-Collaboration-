import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchTeamDocuments, createDocument, fetchDocumentById, setCurrentDocumentContent } from '../features/document/documentSlice';
import { fetchTeamDetails } from '../features/team/teamSlice'; 
import socket from '../socket/socket';
import { ArrowLeft, Plus, FileText } from 'lucide-react';

const DocumentEditor = () => {
    const { teamId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user } = useSelector(state => state.auth);
    const { documents, currentDocument, isLoading } = useSelector(state => state.document);
    
    const [selectedDocId, setSelectedDocId] = useState(null);
    const [newDocTitle, setNewDocTitle] = useState('');
    const [localContent, setLocalContent] = useState('');

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        dispatch(fetchTeamDocuments(teamId));
    }, [user, navigate, dispatch, teamId]);

    useEffect(() => {
        if (selectedDocId) {
            dispatch(fetchDocumentById(selectedDocId));
            
            socket.emit('setup', user);
            socket.emit('join-document', selectedDocId);

            const handleUpdate = (newContent) => {
                setLocalContent(newContent);
            };

            socket.on('document-updated', handleUpdate);

            return () => {
                socket.off('document-updated', handleUpdate);
            };
        }
    }, [selectedDocId, dispatch, user]);

    useEffect(() => {
        if (currentDocument) {
            setLocalContent(currentDocument.content);
        }
    }, [currentDocument]);

    const handleCreateDoc = (e) => {
        e.preventDefault();
        if (newDocTitle.trim()) {
            dispatch(createDocument({ title: newDocTitle, teamId }));
            setNewDocTitle('');
        }
    };

    const handleContentChange = (e) => {
        const value = e.target.value;
        setLocalContent(value);
        socket.emit('edit-document', { documentId: selectedDocId, content: value });
    };

    return (
        <div className="h-[calc(100vh-64px)] flex max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 gap-6">
            {/* Sidebar for Document List */}
            <div className="w-1/3 flex flex-col bg-white rounded-xl shadow border border-gray-200 overflow-hidden">
                <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Link to={`/team/${teamId}`} className="text-gray-500 hover:text-gray-900">
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <h2 className="font-bold text-gray-900 mt-1">Documents</h2>
                    </div>
                </div>
                
                <div className="p-4 border-b border-gray-200">
                    <form onSubmit={handleCreateDoc} className="flex gap-2">
                        <input
                            type="text"
                            value={newDocTitle}
                            onChange={(e) => setNewDocTitle(e.target.value)}
                            placeholder="New document title"
                            className="flex-1 px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 text-sm"
                            required
                        />
                        <button type="submit" className="bg-primary-600 text-white p-1.5 rounded-md hover:bg-primary-700">
                            <Plus className="w-4 h-4" />
                        </button>
                    </form>
                </div>

                <div className="flex-1 overflow-y-auto p-2">
                    {isLoading && !documents.length && <p className="text-center text-sm text-gray-500 my-4">Loading...</p>}
                    <ul className="space-y-1">
                        {documents.map(doc => (
                            <li key={doc._id}>
                                <button
                                    onClick={() => setSelectedDocId(doc._id)}
                                    className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-2 text-sm transition ${selectedDocId === doc._id ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-700 hover:bg-gray-100'}`}
                                >
                                    <FileText className="w-4 h-4 text-gray-400" />
                                    {doc.title}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Editor Area */}
            <div className="flex-1 bg-white rounded-xl shadow border border-gray-200 overflow-hidden flex flex-col">
                {selectedDocId && currentDocument ? (
                    <>
                        <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                            <h2 className="font-bold text-gray-900">{currentDocument.title}</h2>
                            <span className="text-xs text-gray-500 flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                                Live Sync On
                            </span>
                        </div>
                        <textarea
                            className="flex-1 p-6 resize-none focus:outline-none font-mono text-gray-800 leading-relaxed"
                            value={localContent}
                            onChange={handleContentChange}
                            placeholder="Start typing your document here..."
                        />
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
                        <FileText className="w-16 h-16 text-gray-300 mb-4" />
                        <p>Select a document from the sidebar to start editing</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DocumentEditor;
