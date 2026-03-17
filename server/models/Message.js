import mongoose from 'mongoose';

const messageSchema = mongoose.Schema({
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    teamId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Team',
    },
    message: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
});

const Message = mongoose.model('Message', messageSchema);
export default Message;
