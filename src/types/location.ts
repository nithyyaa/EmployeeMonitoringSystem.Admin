export interface LatestLocation {
    employeeId: string;
    sessionId: string;
    latitude: number;
    longitude: number;
    accuracyMeters: number | null;
    capturedAt: string;
}