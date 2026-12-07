import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../api/axiosConfig';
import { Guide, GuideStatus } from '../components/types/Guide';

interface GuidesState {
  guides: Guide[];
  loading: boolean;
  error: string | null;
}

const initialState: GuidesState = {
  guides: [],
  loading: false,
  error: null,
};

// ----- Async Thunks -----------

export const fetchGuides = createAsyncThunk('guides/fetchGuides', async () => {
  const response = await api.get('/guias/');
  return response.data;
});

export const createGuide = createAsyncThunk(
  'guides/createGuide',
  async (newGuide: {
    trackingNumber: string;
    origin: string;
    destination: string;
    currentStatus: GuideStatus;
  }) => {
    const response = await api.post('/guias/', newGuide);
    return response.data;
  }
);

export const updateGuideStatus = createAsyncThunk(
  'guides/updateGuideStatus',
  async (id: number, { rejectWithValue }) => {
    try {
      // Get current guide
      const current = await api.get(`/guias/${id}/`);
      const guide = current.data;

      let nextStatus: GuideStatus | null = null;

      if (guide.currentStatus === 'Pendiente') nextStatus = 'En transito';
      else if (guide.currentStatus === 'En transito') nextStatus = 'Entregado';
      else return guide; // Already delivered

      // Send the update
      const response = await api.patch(`/guias/${id}/`, {
        currentStatus: nextStatus,
      });

      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || 'Error al actualizar el estado');
    }
  }
);
// -------- Slice----

const guidesSlice = createSlice({
  name: 'guides',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchGuides.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchGuides.fulfilled, (state, action) => {
        state.loading = false;
        state.guides = action.payload;
      })
      .addCase(fetchGuides.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Error al cargar las guías';
      })

      // Create
      .addCase(createGuide.fulfilled, (state, action) => {
        state.guides.push(action.payload);
      })

      // Update status
      .addCase(updateGuideStatus.fulfilled, (state, action) => {
        const index = state.guides.findIndex((g) => g.id === action.payload.id);
        if (index !== -1) {
          state.guides[index] = action.payload;
        }
      });
  },
});

export default guidesSlice.reducer;