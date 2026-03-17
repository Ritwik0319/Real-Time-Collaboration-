import Message from '../models/Message.js';
import Team from '../models/Team.js';

export const getTeamMessages = async (req, res) => {
    try {
        const team = await Team.findById(req.params.teamId);
        if (!team || !team.members.includes(req.user._id)) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const messages = await Message.find({ teamId: req.params.teamId })
            .populate('senderId', 'name')
            .sort({ createdAt: 1 });

        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
