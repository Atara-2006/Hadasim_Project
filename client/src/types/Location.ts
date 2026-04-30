export interface StudentLocation {
    studentId: string;
    fullName: string;
    currentLocation: {
        lat: number;
        lng: number;
    };
    distance: string;
    isTooFar: boolean;
    time?: string;
}

export interface CoordinateDetail {
    Degrees: string;
    Minutes: string;
    Seconds: string;
}