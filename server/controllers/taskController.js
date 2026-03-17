import Task from '../models/Task.js';
import Team from '../models/Team.js';

export const createTask = async (req, res) => {
    const { title, description, assignedTo, teamId } = req.body;

    try {
        const team = await Team.findById(teamId);
        if (!team || !team.members.includes(req.user._id)) {
            return res.status(401).json({ message: 'Not authorized for this team' });
        }

        const task = new Task({
            title,
            description,
            assignedTo,
            teamId,
            status: 'Todo',
        });

        const createdTask = await task.save();
        res.status(201).json(createdTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getTeamTasks = async (req, res) => {
    try {
        const team = await Team.findById(req.params.teamId);
        if (!team || !team.members.includes(req.user._id)) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const tasks = await Task.find({ teamId: req.params.teamId }).populate('assignedTo', 'name email');
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateTask = async (req, res) => {
    const { title, description, status, assignedTo } = req.body;

    try {
        let task = await Task.findById(req.params.taskId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        const team = await Team.findById(task.teamId);
        if (!team || !team.members.includes(req.user._id)) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        if (title !== undefined) task.title = title;
        if (description !== undefined) task.description = description;
        if (status !== undefined) task.status = status;
        if (assignedTo !== undefined) task.assignedTo = assignedTo;

        const updatedTask = await task.save();
        res.json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
