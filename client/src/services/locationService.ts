import axios from 'axios';
import type { StudentLocation, ApiResponse } from '../types';

const API_URL = 'http://localhost:5000/api/location';

export const fetchClassLocations = async (teacherId: string): Promise<StudentLocation[]> => {
    try {
        const response = await axios.get<ApiResponse<StudentLocation[]>>(`${API_URL}/class-locations`, {
            headers: { 'teacher-id': teacherId }
        });
        if (response.data.success) return response.data.data;
        throw new Error(response.data.message);
    } catch (error) {
        throw error;
    }
};

export const fetchStudentStatus = async (studentId: string): Promise<ApiResponse<StudentLocation>> => {
    try {
        const response = await axios.get<ApiResponse<StudentLocation>>(`${API_URL}/student-status/${studentId}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};