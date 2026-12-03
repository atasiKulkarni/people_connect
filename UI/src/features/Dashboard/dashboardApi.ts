import { createAsyncThunk } from '@reduxjs/toolkit';
import type { BannerDetail } from './dashboard.type';
import { BannerUrlType, getBannerScreenRequestURL } from './dashboard.utils';
import apiClient from '../../utility/api/apiClient';


export const fetchBanners = createAsyncThunk<BannerDetail[]>(
  'banners/fetchBanners',
  async () => {
    try {
      const response = await apiClient.get(getBannerScreenRequestURL(BannerUrlType.banner));
      console.log("banner_response-->",response.data)
      return response.data;
    } catch (error) {
      console.error("Error fetching banners:", error);
      console.log("error", error);
    }
  }
);
