import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchTeamDetails } from '../features/team/teamSlice';
import api from '../services/api';
import { UserPlus, User } from 'lucide-react';

const TeamMembers = ({ teamId, members }) => {
    const dispatch = useDispatch();
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('');

    const handleInvite = async (e) => {
        e.preventDefault();
        if (!email.trim()) return;

        try {
            await api.post('/teams/add-member', { teamId, email });
            setStatus('success');
            setEmail('');
            dispatch(fetchTeamDetails(teamId));
        } catch (error) {
            setStatus(error.response?.data?.message || 'Error adding member');
        }
    };

    return (
        <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5" /> Team Members ({members.length})
            </h3>
            
            <ul className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                {members.map(member => (
                    <li key={member._id} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm">
                            {member.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-900">{member.name}</p>
                            <p className="text-xs text-gray-500">{member.email}</p>
                        </div>
                    </li>
                ))}
            </ul>

            <div className="border-t border-gray-200 pt-4">
                <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
                    <UserPlus className="w-4 h-4" /> Invite Member
                </h4>
                
                <form onSubmit={handleInvite} className="flex gap-2">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="User email"
                        className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                        required
                    />
                    <button
                        type="submit"
                        className="bg-primary-600 text-white px-3 py-2 rounded-md text-sm hover:bg-primary-700 transition"
                    >
                        Add
                    </button>
                </form>
                {status && (
                    <p className={`mt-2 text-xs ${status === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                        {status === 'success' ? 'Member added successfully!' : status}
                    </p>
                )}
            </div>
        </div>
    );
};

export default TeamMembers;
