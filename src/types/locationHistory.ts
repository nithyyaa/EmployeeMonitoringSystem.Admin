export interface LocationHistory {
    sessionId: string;
    latitude: number;
    longitude: number;
    accuracyMeters: number | null;
    capturedAt: string;
}