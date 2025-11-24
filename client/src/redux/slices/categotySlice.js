import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../api/axios";

export const fetchActiveCategory = createAsyncThunk(
  "category/fetchActivecategory",
  async () => {
    const response = await api.get("category/view_active");
    return response.data;
  }
);

export const fetchAllCategory = createAsyncThunk(
  "category/fetchAllCategory",
  async () => {
    const response = await api.get("category/view/all");
    return response.data;
  }
);

export const categoryToggle = createAsyncThunk(
  "assets/categoryToggle",
  async (id) => {
    const response = await api.put(`category/toggle/isActive/${id}`);
    return response.data;
  }
);

export const addCategory = createAsyncThunk(
  "category/addCategory",
  async (data) => {
    const response = await api.post("category/add", data);
    return response.data;
  }
);

const categorySlice = createSlice({
  name: "category",
  initialState: {
    categories: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      // fetch categorys
      .addCase(fetchActiveCategory.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchActiveCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchActiveCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(fetchAllCategory.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchAllCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(addCategory.pending, (state) => {
        state.loading = true;
      })
      .addCase(addCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categories.push(action.payload);
      })
      .addCase(addCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default categorySlice.reducer;
