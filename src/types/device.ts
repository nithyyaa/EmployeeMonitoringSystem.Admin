export interface Device {
  deviceId: string;
  employeeId: string | null;
  employeeName: string;
  deviceIdentifier: string;
  hostname: string;
  operatingSystem: string;
  applicationVersion: string;
  registeredAt: string;
  assignedAt: string;
  lastSeenAt: string | null;
  isActive: boolean;
  employeeNumber: string;
}