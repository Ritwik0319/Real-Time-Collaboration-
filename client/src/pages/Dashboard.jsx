import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { fetchTeams, createTeam, resetTeamState } from '../features/team/teamSlice';

const Dashboard = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user } = useSelector((state) => state.auth);
    const { teams, isLoading, isError, message } = useSelector((state) => state.team);

    const [newTeamName, setNewTeamName] = useState('');

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        dispatch(fetchTeams());

        return () => {
            dispatch(resetTeamState());
        };
    }, [user, navigate, dispatch]);

    const handleCreateTeam = (e) => {
        e.preventDefault();
        if (newTeamName.trim()) {
            dispatch(createTeam({ name: newTeamName }));
            setNewTeamName('');
        }
    };

    if (isLoading) return <div className="text-center mt-20">Loading...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="md:col-span-1">
                    <div className="bg-white p-6 rounded-xl shadow">
                        <h2 className="text-xl font-semibold mb-4">Create New Team</h2>
                        {isError && <p className="text-red-500 text-sm mb-4">{message}</p>}
                        <form onSubmit={handleCreateTeam}>
                            <input
                                type="text"
                                value={newTeamName}
                                onChange={(e) => setNewTeamName(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500 mb-4"
                                placeholder="Team Name"
                                required
                            />
                            <button
                                type="submit"
                                className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700"
                            >
                                Create Team
                            </button>
                        </form>
                    </div>
                </div>

                <div className="md:col-span-2">
                    <div className="bg-white p-6 rounded-xl shadow">
                        <h2 className="text-xl font-semibold mb-4">Your Teams</h2>
                        {teams.length > 0 ? (
                            <ul className="space-y-4">
                                {teams.map((team) => (
                                    <li key={team._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-900">{team.name}</h3>
                                                <p className="text-sm text-gray-500">Members: {team.members.length}</p>
                                            </div>
                                            <Link
                                                to={`/team/${team._id}`}
                                                className="text-primary-600 hover:text-primary-800 font-medium"
                                            >
                                                Open Team &rarr;
                                            </Link>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500">You are not a member of any teams yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
