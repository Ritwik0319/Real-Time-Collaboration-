import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
    teams: [],
    currentTeam: null,
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
};

export const fetchTeams = createAsyncThunk('team/fetchTeams', async (_, thunkAPI) => {
    try {
        const response = await api.get('/teams');
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
    }
});

export const createTeam = createAsyncThunk('team/createTeam', async (teamData, thunkAPI) => {
    try {
        const response = await api.post('/teams/create', teamData);
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
    }
});

export const fetchTeamDetails = createAsyncThunk('team/fetchTeamDetails', async (teamId, thunkAPI) => {
    try {
        const response = await api.get(`/teams/${teamId}`);
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
    }
});

export const teamSlice = createSlice({
    name: 'team',
    initialState,
    reducers: {
        resetTeamState: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = '';
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchTeams.pending, (state) => { state.isLoading = true; })
            .addCase(fetchTeams.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.teams = action.payload;
            })
            .addCase(fetchTeams.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(createTeam.pending, (state) => { state.isLoading = true; })
            .addCase(createTeam.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.teams.push(action.payload);
            })
            .addCase(createTeam.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(fetchTeamDetails.pending, (state) => { state.isLoading = true; })
            .addCase(fetchTeamDetails.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.currentTeam = action.payload;
            })
            .addCase(fetchTeamDetails.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export const { resetTeamState } = teamSlice.actions;
export default teamSlice.reducer;
