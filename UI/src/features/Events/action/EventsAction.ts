import { createAsyncThunk } from "@reduxjs/toolkit";
import type { EventList } from "../model/EventModel";
import {
  EventUrlType,
  getEventScreenRequestURL,
} from "../utility/EventUtility";

import apiClient from "../../../utility/api/apiClient";

export const fetchEvent = createAsyncThunk<EventList[]>(
  "event/fetchEvents",
  async () => {
    try {
      // const response = await JsonFetch(
      //   getEventScreenRequestURL(EventUrlType.event)
      // );
      // return response;
      const response = await apiClient.get(getEventScreenRequestURL(EventUrlType.event));
      console.log("banner_response-->",response.data)
      return response.data;
      
    } catch (error) {
      console.log("error", error);
    }
  }
);
