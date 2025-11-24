import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../api/axios";

// Fetch assets
export const fetchAsset = createAsyncThunk("assets/fetchAssets", async () => {
  const response = await api.get("asset");
  return response.data;
});

// fetch saved assets
export const fetchSavedAsset = createAsyncThunk(
  "assets/fetchSavedAssets",
  async () => {
    const response = await api.get("asset/saved_assets");
    return response.data;
  }
);

// Add asset
export const addAsset = createAsyncThunk(
  "assets/addAsset",
  async (formData) => {
    const response = await api.post("asset/add", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  }
);

// saved asset toggle
export const assetToggle = createAsyncThunk(
  "assets/assetToggle",
  async (id) => {
    const response = await api.put(`asset/toggle/isSaved/${id}`);
    return response.data;
  }
);

// delete asset
export const assetDelete = createAsyncThunk(
  "assets/assetDelete",
  async (id) => {
    const response = await api.put(`asset/delete/${id}`);
    return response.data;
  }
);

const assetSlice = createSlice({
  name: "asset",
  initialState: {
    item: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAsset.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAsset.fulfilled, (state, action) => {
        state.loading = false;
        state.item = action.payload;
      })
      .addCase(fetchAsset.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(fetchSavedAsset.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSavedAsset.fulfilled, (state, action) => {
        state.loading = false;
        state.item = action.payload;
      })
      .addCase(fetchSavedAsset.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(addAsset.pending, (state) => {
        state.loading = true;
      })
      .addCase(addAsset.fulfilled, (state, action) => {
        state.loading = false;
        state.item.push(action.payload);
      })
      .addCase(addAsset.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(assetToggle.pending, (state) => {
        state.loading = true;
      })
      .addCase(assetToggle.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(assetToggle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(assetDelete.pending, (state) => {
        state.loading = true;
      })
      .addCase(assetDelete.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(assetDelete.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default assetSlice.reducer;
