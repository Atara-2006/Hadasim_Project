export * from './Location';
export * from './Student';
export * from './Teacher';

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}