import type { Employee } from "./employee";

export interface PagedEmployeeResponse {
  employees: Employee[];
  pageNumber: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}