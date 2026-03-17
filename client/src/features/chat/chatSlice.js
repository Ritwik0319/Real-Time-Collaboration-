import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
    messages: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
};

export const fetchTeamMessages = createAsyncThunk('chat/fetchTeamMessages', async (teamId, thunkAPI) => {
    try {
        const response = await api.get(`/chat/${teamId}`);
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
    }
});

export const chatSlice = createSlice({
    name: 'chat',
    initialState,
    reducers: {
        addMessage: (state, action) => {
            state.messages.push(action.payload);
        },
        clearMessages: (state) => {
            state.messages = [];
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchTeamMessages.pending, (state) => { state.isLoading = true; })
            .addCase(fetchTeamMessages.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.messages = action.payload;
            });
    },
});

export const { addMessage, clearMessages } = chatSlice.actions;
export default chatSlice.reducer;
