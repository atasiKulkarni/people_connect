
import { createAsyncThunk } from '@reduxjs/toolkit';
import type { EmployeeList } from '../model/EmployeeModel';
import { EmployeeUrlType, getEmployeeScreenRequestURL } from '../utility/EmployeeUtility';
import apiClient from '../../../utility/api/apiClient';

export const fetchEmployee = createAsyncThunk<EmployeeList[]>(
  'employee/fetchEmployee',
  async () => {
    try {
      // const response = await JsonFetch(getEmployeeScreenRequestURL(EmployeeUrlType.employee));
      // console.log("employee_response-->",response)
      // return response;
      const response = await apiClient.get(getEmployeeScreenRequestURL(EmployeeUrlType.employee));
      console.log("banner_response-->",response.data)
      return response.data;

    } catch (error) {
      console.error("Error fetching employee list:", error);
      console.log("error", error);
    }
  }
);