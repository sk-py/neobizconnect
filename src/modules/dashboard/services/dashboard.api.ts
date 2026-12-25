import { api } from "@/services/axios";
import { DashboardPayload, DashboardResponse } from "../types";

export const fetchDashboardData = async (
  groupCompanyName: string,
  payload: DashboardPayload,
  isDealer: boolean,
): Promise<DashboardResponse> => {
  const endpoint = `/${groupCompanyName}/Dashboard`;
  const res = await api.post(`${endpoint}/V2`, payload);
  return res.data;
};
