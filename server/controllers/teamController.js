import Team from '../models/Team.js';
import User from '../models/User.js';

export const createTeam = async (req, res) => {
    const { name } = req.body;

    try {
        const team = new Team({
            name,
            ownerId: req.user._id,
            members: [req.user._id],
        });

        const createdTeam = await team.save();
        res.status(201).json(createdTeam);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const addMember = async (req, res) => {
    const { teamId, email } = req.body;

    try {
        const team = await Team.findById(teamId);
        if (!team) {
            return res.status(404).json({ message: 'Team not found' });
        }

        // Only owner can add? Requirements don't specify, but let's allow any member for simplicity or just check if req.user is in members
        if (!team.members.includes(req.user._id) && team.ownerId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to add members to this team' })
        }

        const userToAdd = await User.findOne({ email });
        if (!userToAdd) {
            return res.status(404).json({ message: 'User to add not found' });
        }

        if (team.members.includes(userToAdd._id)) {
            return res.status(400).json({ message: 'User already in team' });
        }

        team.members.push(userToAdd._id);
        const updatedTeam = await team.save();

        res.json(updatedTeam);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getTeam = async (req, res) => {
    try {
        const team = await Team.findById(req.params.teamId).populate('members', '-password').populate('ownerId', '-password');
        
        if (!team) {
            return res.status(404).json({ message: 'Team not found' });
        }

        if (!team.members.some(member => member._id.toString() === req.user._id.toString())) {
             return res.status(401).json({ message: 'Not authorized to view this team' })
        }

        res.json(team);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getUserTeams = async (req, res) => {
    try {
        const teams = await Team.find({ members: req.user._id }).populate('ownerId', 'name email');
        res.json(teams);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
