import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchTeamDetails } from '../features/team/teamSlice';
import TeamMembers from '../components/TeamMembers';
import { FolderKanban, MessageSquare, FileText } from 'lucide-react';

const TeamPage = () => {
    const { teamId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user } = useSelector((state) => state.auth);
    const { currentTeam, isLoading, isError, message } = useSelector((state) => state.team);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        dispatch(fetchTeamDetails(teamId));
    }, [user, navigate, dispatch, teamId]);

    if (isLoading || !currentTeam) return <div className="text-center mt-20">Loading...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">{currentTeam.name}</h1>
                    <p className="text-gray-500">Owner: {currentTeam.ownerId.name}</p>
                </div>
                <div className="flex gap-4">
                    <Link to={`/team/${teamId}/tasks`} className="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-md shadow-sm hover:bg-gray-50 text-gray-700">
                        <FolderKanban className="w-5 h-5 text-blue-500" />
                        Task Board
                    </Link>
                    <Link to={`/team/${teamId}/docs`} className="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-md shadow-sm hover:bg-gray-50 text-gray-700">
                        <FileText className="w-5 h-5 text-green-500" />
                        Documents
                    </Link>
                    <Link to={`/team/${teamId}/chat`} className="flex items-center gap-2 bg-primary-600 px-4 py-2 rounded-md shadow-sm hover:bg-primary-700">
                        <MessageSquare className="w-5 h-5" />
                        Team Chat
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    <TeamMembers teamId={teamId} members={currentTeam.members} />
                </div>
                
                <div className="md:col-span-2">
                    <div className="bg-white p-6 rounded-xl shadow h-full flex items-center justify-center flex-col text-center border-2 border-dashed border-gray-200">
                        <div className="bg-primary-100 p-4 rounded-full mb-4">
                            <FolderKanban className="w-10 h-10 text-primary-600" />
                        </div>
                        <h2 className="text-xl font-medium text-gray-900 mb-2">Select a workspace</h2>
                        <p className="text-gray-500 max-w-sm mb-6">
                            Manage tasks on the Kanban board, collaborate on real-time documents, or discuss with your team in the chat room.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeamPage;
