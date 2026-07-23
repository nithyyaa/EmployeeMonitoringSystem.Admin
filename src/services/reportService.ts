import api from "./api";

export interface TimelineEvent {
    eventType: string;
    eventTime: string;
    details: string | null;
}

export interface EmployeeReport {
    employeeId: string;
    employeeNumber: string;
    employeeName: string;
    reportDate: string;
    totalSessions: number;
    totalActiveTime: string;
    totalIdleTime: string;
    totalActiveEvents: number;
    totalIdleEvents: number;
    timeline: TimelineEvent[];
}

export const getEmployeeReport = async (
    employeeId: string,
    date?: string
): Promise<EmployeeReport> => {

    let url = `/reports/${employeeId}`;

    if (date) {
        url += `?date=${date}`;
    }

    const response = await api.get(url);

    return response.data;
};