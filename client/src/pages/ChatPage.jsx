import { useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchTeamMessages, addMessage } from '../features/chat/chatSlice';
import socket from '../socket/socket';
import { ArrowLeft, Send } from 'lucide-react';

const ChatPage = () => {
    const { teamId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user } = useSelector(state => state.auth);
    const { messages, isLoading } = useSelector(state => state.chat);
    
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        dispatch(fetchTeamMessages(teamId));

        socket.emit('setup', user);
        socket.emit('join-team-room', teamId);

        const handleReceiveMessage = (msg) => {
            dispatch(addMessage(msg));
        };

        socket.on('receive-message', handleReceiveMessage);

        return () => {
            socket.off('receive-message', handleReceiveMessage);
        };
    }, [user, navigate, dispatch, teamId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        socket.emit('send-message', {
            teamId,
            senderId: user._id,
            message: newMessage,
        });

        setNewMessage('');
    };

    return (
        <div className="h-[calc(100vh-64px)] max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-col">
            <div className="bg-white rounded-t-xl shadow-sm border border-gray-200 p-4 flex items-center gap-4 shrink-0 z-10">
                <Link to={`/team/${teamId}`} className="text-gray-500 hover:text-gray-900">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Team Chat</h1>
                    <span className="text-xs text-green-600 flex items-center gap-1 font-medium">
                        <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse"></span>
                        Connected
                    </span>
                </div>
            </div>

            <div className="flex-1 bg-gray-50 border-x border-gray-200 overflow-y-auto p-4 flex flex-col gap-4">
                {isLoading && messages.length === 0 ? (
                    <div className="text-center text-gray-500 mt-4">Loading messages...</div>
                ) : (
                    messages.map((msg, index) => {
                        const isOwn = msg.senderId?._id === user._id || msg.senderId === user._id; // handle populated vs non-populated cases
                        return (
                            <div key={msg._id || index} className={`flex flex-col max-w-[70%] ${isOwn ? 'self-end items-end' : 'self-start items-start'}`}>
                                {!isOwn && <span className="text-xs text-gray-500 ml-1 mb-1">{msg.senderId?.name || 'Unknown'}</span>}
                                <div className={`px-4 py-2 rounded-2xl ${isOwn ? 'bg-primary-600 text-white rounded-tr-sm' : 'bg-white text-gray-800 border border-gray-200 shadow-sm rounded-tl-sm'}`}>
                                    <p className="whitespace-pre-wrap break-words">{msg.message}</p>
                                </div>
                            </div>
                        );
                    })
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="bg-white rounded-b-xl shadow-sm border border-gray-200 p-4 shrink-0">
                <form onSubmit={handleSendMessage} className="flex gap-4">
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition"
                    />
                    <button
                        type="submit"
                        disabled={!newMessage.trim()}
                        className="bg-primary-600 text-white p-3 rounded-full hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                        <Send className="w-5 h-5 ml-1" />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChatPage;
