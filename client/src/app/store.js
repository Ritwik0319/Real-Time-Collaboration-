import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import teamReducer from '../features/team/teamSlice';
import documentReducer from '../features/document/documentSlice';
import taskReducer from '../features/tasks/taskSlice';
import chatReducer from '../features/chat/chatSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        team: teamReducer,
        document: documentReducer,
        tasks: taskReducer,
        chat: chatReducer,
    },
});
