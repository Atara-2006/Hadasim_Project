import axios from 'axios';
import type { Teacher, ApiResponse } from '../types';

const API_URL = 'http://localhost:5000/api/teachers';

export const registerTeacher = async (teacherData: Teacher): Promise<ApiResponse<Teacher>> => {
    try {
        const response = await axios.post<ApiResponse<Teacher>>(`${API_URL}/register`, teacherData);
        return response.data;
    } catch (error) {
        console.error("Error registering teacher:", error);
        throw error;
    }
};

export const loginTeacher = async (loginData: any): Promise<ApiResponse<any>> => {
    try {
        const response = await axios.post<ApiResponse<any>>(`${API_URL}/login`, loginData);
        return response.data;
    } catch (error) {
        throw error;
    }
};