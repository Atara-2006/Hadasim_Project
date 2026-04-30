import axios from 'axios';
import type { Student, ApiResponse } from '../types';

const API_URL = 'http://localhost:5000/api/students';

export const registerStudent = async (studentData: Student): Promise<ApiResponse<Student>> => {
    try {
        const response = await axios.post<ApiResponse<Student>>(`${API_URL}/register`, studentData);
        return response.data;
    } catch (error) {
        console.error("Error registering student:", error);
        throw error;
    }
};

export const loginStudent = async (loginData: any): Promise<ApiResponse<any>> => {
    try {
        const response = await axios.post<ApiResponse<any>>(`${API_URL}/login`, loginData);
        return response.data;
    } catch (error) {
        throw error;
    }
};