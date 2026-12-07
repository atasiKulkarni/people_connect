
// import { createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';
// import apiClient from '../../utility/api/apiClient';
// import type { EngagePost } from './engage.type';
// import { EngageUrlType, getEngageScreenRequestURL } from './engage.utils';


// export const getPost = createAsyncThunk<EngagePost[]>(
//   'engage/getPost',
//   async () => {
//     try {


//       const response = await apiClient.get(getEngageScreenRequestURL(EngageUrlType.engage));
//       console.log("banner_response-->",response.data)
//       return response.data;
      
//     } catch (error) {
//       console.error("Error fetching engage list:", error);
//       console.log("error", error);
//     }
//   }
// );


// export const createPost = createAsyncThunk(
//   "engage/createPost",
//   async (formData: FormData) => {
//     const response = await apiClient.post(getEngageScreenRequestURL(EngageUrlType.engage), formData, {
//       headers: { "Content-Type": "multipart/form-data" }
//     });
//     return response.data;
//   }
// );

// export const toggleLike = createAsyncThunk(
//   "engage/toggleLike",
//   async (postId: number, {rejectWithValue}) => {
//     try {
//       const response = await apiClient.post(getEngageScreenRequestURL(EngageUrlType.postLike), {
//         post_id: postId,
//         user_name: "Atasi" // Or get this from your auth state
//       });
//       console.log("toggle_response-->",response)
//       return response.data; // Should return the updated post or the like status
//     } catch (error) {
//       if (axios.isAxiosError(error)) {
//         return rejectWithValue(error.response?.data || "Failed to toggle like");
//       }

//       console.error("Error fetching engage list:", error);
//       console.log("error", error);
//       return rejectWithValue("An unknown error occurred");
//     }
//   }
// );

// export const getMyActivity = createAsyncThunk<EngagePost[]>(
//   'engage/getMyActivity',
//   async () => {
//     try {
//       console.log("getMyActivity_url-->",getEngageScreenRequestURL(EngageUrlType.getMyActivity))
//       const response = await apiClient.get(getEngageScreenRequestURL(EngageUrlType.getMyActivity));
//       console.log("myactivity_request_response-->",response)
//       return response.data;
//     } catch (error) {
//       console.error("Error fetching engage list:", error);
//       console.log("error", error);
//     }
//   }
// );


// export const toggleSave = createAsyncThunk(
//   "engage/toggleSave",
//   async (postId: number, {rejectWithValue}) => {
//     try {
    
//       const response = await apiClient.post(getEngageScreenRequestURL(EngageUrlType.toggleSave), {
//         post_id: postId,
//         user_name: "Atasi" 
//       });
//       console.log("toggle_save_response-->",response)
//       return response.data; 
//     } catch (error) {
//       if (axios.isAxiosError(error)) {
//         return rejectWithValue(error.response?.data || "Failed to toggle save");
//       }

//       console.error("Error fetching engage list:", error);
//       console.log("error", error);
//       return rejectWithValue("An unknown error occurred");
//     }
//   }
// );

// export const getSavedPost = createAsyncThunk<EngagePost[]>(
//   'engage/getSavedPost',
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await apiClient.get(getEngageScreenRequestURL(EngageUrlType.getSavedPost));
//       console.log("mySavedPost_request_response-->", response.data);
//       return response.data as EngagePost[];
//     } catch (error) {
//       console.error("Error fetching engage list:", error);
//       if (axios.isAxiosError(error)) {
//         return rejectWithValue(error.response?.data || "Failed to fetch saved posts");
//       }
//       return rejectWithValue("An unknown error occurred");
//     }
//   }
// );

