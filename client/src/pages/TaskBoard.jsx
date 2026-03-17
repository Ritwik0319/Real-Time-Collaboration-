import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchTeamTasks, createTask, updateTask, updateTaskLocally } from '../features/tasks/taskSlice';
import { fetchTeamDetails } from '../features/team/teamSlice';
import { ArrowLeft, Plus } from 'lucide-react';

const TaskBoard = () => {
    const { teamId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user } = useSelector(state => state.auth);
    const { tasks, isLoading } = useSelector(state => state.tasks);
    const { currentTeam } = useSelector(state => state.team);

    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [isCreating, setIsCreating] = useState(false);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        dispatch(fetchTeamTasks(teamId));
        if (!currentTeam || currentTeam._id !== teamId) {
            dispatch(fetchTeamDetails(teamId));
        }
    }, [user, navigate, dispatch, teamId, currentTeam]);

    const handleCreateTask = (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        dispatch(createTask({ title: newTaskTitle, teamId }));
        setNewTaskTitle('');
        setIsCreating(false);
    };

    const handleDragStart = (e, taskId) => {
        e.dataTransfer.setData('taskId', taskId);
    };

    const handleDrop = (e, newStatus) => {
        const taskId = e.dataTransfer.getData('taskId');
        const task = tasks.find(t => t._id === taskId);
        
        if (task && task.status !== newStatus) {
            // Optimistic update
            const updatedTask = { ...task, status: newStatus };
            dispatch(updateTaskLocally(updatedTask));
            // API call
            dispatch(updateTask({ _id: taskId, status: newStatus }));
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const columns = ['Todo', 'InProgress', 'Done'];

    if (isLoading && !tasks.length) return <div className="text-center mt-20">Loading...</div>;

    return (
        <div className="h-[calc(100vh-64px)] flex flex-col pt-4">
            <div className="max-w-7xl mx-auto px-4 w-full mb-4 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-4">
                    <Link to={`/team/${teamId}`} className="text-gray-500 hover:text-gray-900">
                        <ArrowLeft className="w-6 h-6" />
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900 mt-1">
                        Task Board {currentTeam ? `- ${currentTeam.name}` : ''}
                    </h1>
                </div>
                <button 
                    onClick={() => setIsCreating(true)}
                    className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" /> New Task
                </button>
            </div>

            {isCreating && (
                <div className="max-w-7xl mx-auto px-4 w-full mb-6 shrink-0">
                    <form onSubmit={handleCreateTask} className="flex gap-2 bg-white p-4 rounded-lg shadow-sm">
                        <input
                            type="text"
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            placeholder="What needs to be done?"
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                            autoFocus
                        />
                        <button type="submit" className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700">Save</button>
                        <button type="button" onClick={() => setIsCreating(false)} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-300">Cancel</button>
                    </form>
                </div>
            )}

            <div className="flex-1 overflow-x-auto pb-4">
                <div className="max-w-7xl mx-auto px-4 w-full h-full flex gap-6 min-w-max">
                    {columns.map(status => (
                        <div 
                            key={status}
                            className="flex-1 flex flex-col bg-gray-100 rounded-xl min-w-[300px] max-w-[400px]"
                            onDrop={(e) => handleDrop(e, status)}
                            onDragOver={handleDragOver}
                        >
                            <div className="p-4 font-bold text-gray-700 border-b border-gray-200 uppercase text-sm tracking-wider">
                                {status.replace(/([A-Z])/g, ' $1').trim()} ({tasks.filter(t => t.status === status).length})
                            </div>
                            <div className="p-4 flex-1 overflow-y-auto space-y-3">
                                {tasks.filter(t => t.status === status).map(task => (
                                    <div 
                                        key={task._id}
                                        draggable
                                        onDragStart={(e) => handleDragStart(e, task._id)}
                                        className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 cursor-move hover:shadow-md transition group"
                                    >
                                        <p className="font-medium text-gray-900 group-hover:text-primary-600 transition">{task.title}</p>
                                        {task.description && <p className="text-sm text-gray-500 mt-2 line-clamp-2">{task.description}</p>}
                                        <div className="mt-3 flex justify-between items-center text-xs text-gray-400">
                                            <span>{new Date(task.createdAt).toLocaleDateString()}</span>
                                            {task.assignedTo && <span className="bg-gray-100 px-2 py-1 rounded-full text-gray-600">{task.assignedTo.name}</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TaskBoard;
