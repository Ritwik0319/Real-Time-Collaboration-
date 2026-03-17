import Document from '../models/Document.js';
import Team from '../models/Team.js';

export const createDocument = async (req, res) => {
    const { title, teamId } = req.body;

    try {
        const team = await Team.findById(teamId);
        if (!team || !team.members.includes(req.user._id)) {
            return res.status(401).json({ message: 'Not authorized for this team' });
        }

        const document = new Document({
            title,
            teamId,
            createdBy: req.user._id,
            content: '',
        });

        const createdDocument = await document.save();
        res.status(201).json(createdDocument);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getTeamDocuments = async (req, res) => {
    try {
        const team = await Team.findById(req.params.teamId);
        if (!team || !team.members.includes(req.user._id)) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const documents = await Document.find({ teamId: req.params.teamId }).populate('createdBy', 'name');
        res.json(documents);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getDocumentById = async (req, res) => {
    try {
        const document = await Document.findById(req.params.id);
        if (!document) {
            return res.status(404).json({ message: 'Document not found' });
        }

        const team = await Team.findById(document.teamId);
        if (!team || !team.members.includes(req.user._id)) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        res.json(document);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
