import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
    documents: [],
    currentDocument: null,
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
};

export const fetchTeamDocuments = createAsyncThunk('document/fetchTeamDocuments', async (teamId, thunkAPI) => {
    try {
        const response = await api.get(`/documents/team/${teamId}`);
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
    }
});

export const createDocument = createAsyncThunk('document/createDocument', async (docData, thunkAPI) => {
    try {
        const response = await api.post('/documents/create', docData);
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
    }
});

export const fetchDocumentById = createAsyncThunk('document/fetchDocumentById', async (docId, thunkAPI) => {
    try {
        const response = await api.get(`/documents/${docId}`);
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
    }
});

export const documentSlice = createSlice({
    name: 'document',
    initialState,
    reducers: {
        setCurrentDocumentContent: (state, action) => {
            if (state.currentDocument) {
                state.currentDocument.content = action.payload;
            }
        },
        resetDocumentState: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = '';
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchTeamDocuments.pending, (state) => { state.isLoading = true; })
            .addCase(fetchTeamDocuments.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.documents = action.payload;
            })
            .addCase(createDocument.fulfilled, (state, action) => {
                state.documents.push(action.payload);
            })
            .addCase(fetchDocumentById.pending, (state) => { state.isLoading = true; })
            .addCase(fetchDocumentById.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.currentDocument = action.payload;
            });
    },
});

export const { setCurrentDocumentContent, resetDocumentState } = documentSlice.actions;
export default documentSlice.reducer;
