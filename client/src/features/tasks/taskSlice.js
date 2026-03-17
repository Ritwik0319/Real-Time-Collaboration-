import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
    tasks: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
};

export const fetchTeamTasks = createAsyncThunk('tasks/fetchTeamTasks', async (teamId, thunkAPI) => {
    try {
        const response = await api.get(`/tasks/${teamId}`);
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
    }
});

export const createTask = createAsyncThunk('tasks/createTask', async (taskData, thunkAPI) => {
    try {
        const response = await api.post('/tasks/create', taskData);
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
    }
});

export const updateTask = createAsyncThunk('tasks/updateTask', async (taskData, thunkAPI) => {
    try {
        const response = await api.put(`/tasks/${taskData._id}`, taskData);
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
    }
});

export const taskSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        updateTaskLocally: (state, action) => {
            const index = state.tasks.findIndex(t => t._id === action.payload._id);
            if (index !== -1) {
                state.tasks[index] = action.payload;
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchTeamTasks.pending, (state) => { state.isLoading = true; })
            .addCase(fetchTeamTasks.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.tasks = action.payload;
            })
            .addCase(createTask.fulfilled, (state, action) => {
                state.tasks.push(action.payload);
            })
            .addCase(updateTask.fulfilled, (state, action) => {
                const index = state.tasks.findIndex(t => t._id === action.payload._id);
                if (index !== -1) {
                    state.tasks[index] = action.payload;
                }
            });
    },
});

export const { updateTaskLocally } = taskSlice.actions;
export default taskSlice.reducer;
